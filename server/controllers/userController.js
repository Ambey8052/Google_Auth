import axios from "axios";
import jwt from "jsonwebtoken";
import { User } from "../models/user.js";
import { oauth2client } from "../utils/userConfig.js";

export const getUser = async (req, res) => {
    try {
        const users = await User.find({});
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch users", error: error.message });
    }
};

export const addUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "name, email and password are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "User already registered" });
        }

        const createdUser = await User.create({ name, email, password });
        return res.status(201).json({ message: "User created successfully", user: createdUser });
    } catch (error) {
        return res.status(500).json({ message: "Failed to create user", error: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: "Failed to fetch user", error: error.message });
    }
};

export const googleAuth = async (req, res) => {
    try {
        const code = req.query.code;
        if (!code) {
            return res.status(400).json({ message: "Authorization code is required" });
        }

        const googleRes = await oauth2client.getToken(code);
        oauth2client.setCredentials(googleRes.tokens);

        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
        );

        const { email, name, picture } = userRes.data;

        if (!email) {
            return res.status(400).json({ message: "Google account email is not available" });
        }

        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({
                name: name || email.split("@")[0],
                email,
                image: picture,
                password: "",
            });
        }

        const token = jwt.sign(
            { _id: user._id, email: user.email },
            process.env.JWT_SECRET || "dev_secret",
            { expiresIn: "1d" }
        );

        return res.status(200).json({ token, user });
    } catch (error) {
        return res.status(500).json({ message: "Google authentication failed", error: error.message });
    }
};
