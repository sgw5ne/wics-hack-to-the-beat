/**
 * This is an example of a basic node.js script that performs
 * the Client Credentials oAuth2 flow to authenticate against
 * the Spotify Accounts.
 *
 * For more information, read
 * https://developer.spotify.com/documentation/web-api/tutorials/client-credentials-flow
 */

const client_id = '11103a82b56e4ef0a5befeeaa176528e'; 
const client_secret = 'a2859f01084d4dd4b59f2214cc7c434d';

async function getToken() {
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    body: new URLSearchParams({
      'grant_type': 'client_credentials',
    }),
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + (Buffer.from(client_id + ':' + client_secret).toString('base64')),
    },
  });

  return await response.json();
}

async function getTrackInfo(access_token) {
  const response = await fetch("https://api.spotify.com/v1/tracks/4TNbxDamkMwEEr2rfX0Z1u", {
    method: 'GET',
    headers: { 'Authorization': 'Bearer ' + access_token },
  });

  const track = await response.json();

  console.log("Track:", track.name);
  console.log("Genre", track.album.genres);
  console.log("Album cover images:", track.album.images);
  console.log("Largest cover URL:", track.album.images?.[0]?.url);

  return await response.json();
}

async function getAdo(access_token) {
  
}

getToken().then(response => {
  getTrackInfo(response.access_token).then(profile => {
    console.log(profile)
  })
});