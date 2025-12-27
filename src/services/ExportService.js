const { Pool } = require('pg');
const config = require('../config/config');

class ExportService {
  constructor() {
    this._pool = new Pool(config.database);
  }

  async getPlaylistById(playlistId) {
    const playlistQuery = {
      text: `SELECT playlists.id, playlists.name 
              FROM playlists 
              WHERE playlists.id = $1`,
      values: [playlistId],
    };

    const songsQuery = {
      text: `SELECT songs.title, songs.performer 
              FROM songs 
              LEFT JOIN playlist_songs ON playlist_songs.song_id = songs.id 
              WHERE playlist_songs.playlist_id = $1`,
      values: [playlistId],
    };

    const playlistResult = await this._pool.query(playlistQuery);
    const songsResult = await this._pool.query(songsQuery);

    return {
      playlist: {
        id: playlistResult.rows[0].id,
        name: playlistResult.rows[0].name,
        songs: songsResult.rows,
      },
    };
  }
}

module.exports = ExportService;
