const musicModel = require('../models/music.model')
const albumModel = require('../models/album.model')
const jwt = require('jsonwebtoken')
const { uploadFile } = require('../services/storage.service')


async function createMusic(req, res) {
    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user._id
    })

    res.status(201).json({
        message: 'Music created successfully',
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist
        }
    })
}

async function createAlbum(req, res) {

    const { title, musics } = req.body;

    const album = await albumModel.create({
        title,
        artist: req.user._id,
        musics: musics
    })

    res.status(201).json({
        message: 'Album created Successfully',
        album: {
            id: album._id,
            title: album.title,
            artist: album.artist,
            musics: album.musics
        }
    })
}

async function getAllMusic(req, res) {
    const musics = await musicModel.find()
    res.status(200).json({ message: 'Music fetched successfully', musics: musics })
}

async function getAllAlbum(req, res) {
    const musics = await albumModel.find()
    res.status(200).json({ message: 'Album fetched successfully', albums: album })
}

module.exports = { createMusic, createAlbum, getAllMusic, getAllAlbum }