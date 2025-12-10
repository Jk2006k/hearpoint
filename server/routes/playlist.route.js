const router = require('express').Router()
const {
    postPlaylist,
    getPlaylists,
    getPlaylistById,
    updatePlaylist,
    deletePlaylist,
    deleteSongFromPlaylist,
    addSongsToPlaylist
}  = require("../controllers/playlist.controller")


router.post('/post', postPlaylist)
router.get('/all', getPlaylists)
router.get('/:id', getPlaylistById)
router.put("/:id", updatePlaylist)
router.delete("/:id", deletePlaylist)
router.put('/:id/add-songs', addSongsToPlaylist)
router.delete('/:id/songs/:songId', deleteSongFromPlaylist)

module.exports = router