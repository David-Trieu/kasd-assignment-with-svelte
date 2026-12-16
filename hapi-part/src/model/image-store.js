import * as cloudinary from "cloudinary";
import { writeFileSync, mkdirSync, unlinkSync, existsSync, readdirSync } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import dotenv from "dotenv";

dotenv.config();

const credentials = {
    cloud_name: process.env.cloud_name,
    api_key: process.env.api_key,
    api_secret: process.env.api_secret
};

// Ohne Cloudinary-Zugangsdaten werden Bilder lokal in public/uploads gespeichert
// und ueber die bestehende /{param*}-Route ausgeliefert.
const useCloudinary = Boolean(credentials.cloud_name && credentials.api_key && credentials.api_secret);
const LOCAL_DIR = "./public/uploads";
const publicUrl = () => (process.env.PUBLIC_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/$/, "");

if (useCloudinary) {
    cloudinary.config(credentials);
} else {
    console.log("Kein Cloudinary-Konto konfiguriert: Bilder werden lokal in public/uploads gespeichert.");
}

function detectExtension(buffer) {
    if (!buffer || buffer.length < 12) return ".img";
    if (buffer[0] === 0xff && buffer[1] === 0xd8) return ".jpg";
    if (buffer[0] === 0x89 && buffer.toString("ascii", 1, 4) === "PNG") return ".png";
    if (buffer.toString("ascii", 0, 3) === "GIF") return ".gif";
    if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return ".webp";
    return ".img";
}

export const imageStore = {

    getAllImages: async function() {
        if (!useCloudinary) {
            if (!existsSync(LOCAL_DIR)) return [];
            return readdirSync(LOCAL_DIR).map((name) => ({ public_id: name, url: `${publicUrl()}/uploads/${name}` }));
        }
        const result = await cloudinary.v2.api.resources();
        return result.resources;
    },

    uploadImage: async function(imagefile) {
        if (!useCloudinary) {
            mkdirSync(LOCAL_DIR, { recursive: true });
            const name = randomUUID() + detectExtension(imagefile);
            writeFileSync(path.join(LOCAL_DIR, name), imagefile);
            return `${publicUrl()}/uploads/${name}`;
        }
        writeFileSync("./public/temp.img", imagefile);
        const response = await cloudinary.v2.uploader.upload("./public/temp.img");
        return response.url;
    },

    deleteImage: async function(img) {
        if (!img) return;
        if (!useCloudinary) {
            const name = path.basename(String(img));
            const file = path.join(LOCAL_DIR, name);
            if (/^[\w-]+\.\w+$/.test(name) && existsSync(file)) unlinkSync(file);
            return;
        }
        const shorturl = img.slice(0, -4);
        const words = shorturl.split("/")
        const public_id = words.pop();
        await cloudinary.v2.uploader.destroy(public_id, {});
    }
};
