"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("./client");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const API = process.env.WHETHER_API;
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.get('/weather/:location', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const location = req.params.location;
        const LOCATION = yield client_1.client.get(location);
        if (LOCATION) {
            const data = JSON.parse(LOCATION);
            return res.json(data);
        }
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API}&units=metric`;
        const result = yield fetch(url);
        const data = yield result.json();
        const detail = {
            discription: data.weather[0].description,
            tempreature: data.main.temp,
            humidity: data.main.humidity,
            location: data.name,
            country: data.sys.country
        };
        yield client_1.client.set(location, JSON.stringify(detail), "EX", 60);
        return res.json(detail);
    }
    catch (e) {
        res.send("Enter the place correctly");
    }
}));
app.listen(3000);
