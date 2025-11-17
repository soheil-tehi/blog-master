import multer from "multer";
import path, { dirname } from "path";
import crypto from "crypto"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const store = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../public/post/cover"))
    },
    filename: (req, file, cb) => {
        const hash = crypto.createHash("sha256")
            .update(Date.now() + file.originalname)
            .digest("hex");
        const extentionFile = path.extname(file.originalname);
        cb(null, `${hash}${extentionFile}`)
    }
})

const upload = multer({ storage: store });

export default upload