import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { usePlaylistStore } from '../stores/usePlaylistStore'

const ManagePlaylist = () => {
  const { id } = useParams()
  const [playlist, setPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addingSong, setAddingSong] = useState(false)
  const [newSong, setNewSong] = useState({ title: '', author: '', coverimg: '' })

  const baseUrl = import.meta.env.VITE_ENV === "development"
    ? "http://localhost:8000"
    : "https://almostus.onrender.com"

  const { songs = [], getSongsByPlaylist } = usePlaylistStore()

  const fetchPlaylist = async () => {
    try {
      const res = await axios.get(`${baseUrl}/api/playlists/${id}`)
      setPlaylist(res.data)
    } catch (err) {
      setError('Error fetching playlist details')
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPlaylist()
  }, [id])

  useEffect(() => {
    getSongsByPlaylist(id)
  }, [id])

  const handleDelete = async (songId) => {
    console.log("delete song with ID:", songId, id)
    try {
      await axios.delete(`${baseUrl}/api/playlists/${id}/songs/${songId}`)
      getSongsByPlaylist(id)
      fetchPlaylist()
      alert("Song deleted successfully")
    } catch (err) {
      console.error("❌ Failed to delete song from playlist:", err.response?.data || err.message)
      alert("Error deleting song. Check console for details.")
    }
  }

  const handleAddSong = async () => {
    try {
      await axios.post(`${baseUrl}/api/playlists/${id}/songs`, newSong)
      getSongsByPlaylist(id)
      fetchPlaylist()
      setAddingSong(false)
      setNewSong({ title: '', author: '', coverimg: '' })
    } catch (err) {
      console.error("Failed to add song:", err)
    }
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-5xl font-bold mb-2 text-white">{playlist.title}</h2>
      <img
        src={
          playlist.coverimg?.startsWith('http')
            ? playlist.coverimg
            : `data:https://pixlr.com/images/fileconverter/upload.png,${playlist.coverimg}`
        }
        alt={playlist.title}
        className="w-full h-64 object-cover rounded mb-4"
      />
      <p className="text-gray-600 mb-1">Author: {playlist.author}</p>
      <p className="text-gray-500">{playlist.description}</p>

      <div className="flex justify-between items-center my-10">
        <h1 className="text-2xl font-black text-white">Songs</h1>
        <button onClick={() => setAddingSong(!addingSong)}>
          <img src="https://img.freepik.com/premium-vector/music-black-white-isolated-icon-vector-illustration_801978-6512.jpg" alt="Add" className="w-12 h-12" />
        </button>
      </div>

      {addingSong && (
        <div className="mb-6 bg-zinc-900 p-4 rounded-md">
          <input
            type="text"
            placeholder="Title"
            value={newSong.title}
            onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
            className="p-2 w-full mb-2 rounded bg-zinc-700 text-white"
          />
          <input
            type="text"
            placeholder="Author"
            value={newSong.author}
            onChange={(e) => setNewSong({ ...newSong, author: e.target.value })}
            className="p-2 w-full mb-2 rounded bg-zinc-700 text-white"
          />
          <input
            type="text"
            placeholder="Cover Image URL"
            value={newSong.coverimg}
            onChange={(e) => setNewSong({ ...newSong, coverimg: e.target.value })}
            className="p-2 w-full mb-2 rounded bg-zinc-700 text-white"
          />
          <button
            onClick={handleAddSong}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Song
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {songs && songs.length > 0 ? (
          songs.map((song) => (
            <div
              key={song._id}
              className="bg-zinc-800 p-3 rounded-md flex justify-between items-center text-white"
            >
              <div className="flex gap-3 items-center">
                <img
                  className="w-12 h-12 object-cover rounded"
                  src={song.coverimg || '/default-cover.jpg'}
                  alt={song.title}
                />
                <div>
                  <h1 className="text-md font-semibold">{song.title}</h1>
                  <p className="text-sm text-zinc-400">{song.author}</p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(song._id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No songs available</p>
        )}
      </div>
    </div>
  )
}

export default ManagePlaylist
