import React, { useEffect, useState } from 'react';
import { FaSpotify } from "react-icons/fa";
import { Modal } from 'antd';
import { SPOTIFY_REDIRECT_URI } from '../config';

const Login: React.FC = () => {
  const [clientId, setClientId] = useState('')
  const [clientSecret, setClientSecret] = useState('')
  const [visible, setVisible] = useState(false);
  const redirectUrl = SPOTIFY_REDIRECT_URI;

  const handleLoginClick = () => {
    setVisible(true);
    localStorage.removeItem('id')

  };
  const handleLoginSubmit = () => {
    localStorage.setItem('id', clientId)
    localStorage.setItem('secret', clientSecret)
    const authUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUrl}&scope=streaming%20user-read-private%20user-read-email`;
    window.location.href = authUrl;
  }

  const handleIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClientId(e.target.value)
  }

  const handleSecretChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClientSecret(e.target.value)
  }

  useEffect(() => {
    const clientID = localStorage.getItem('id')
    setClientId(clientID ? clientID : '')


  }, [])


  return (
    <>
      <button type='button' className='btnl' onClick={handleLoginClick}>
        Login
        <FaSpotify className='icon' />
      </button>

      {visible &&
        <Modal
          title="Login using your spotify dev account"
          open={visible}
          onOk={handleLoginSubmit}
          onCancel={() => setVisible(false)}
        >
          <input
            type="text"
            placeholder="Please enter your client ID"
            value={clientId}
            onChange={handleIdChange}
            className='search-input'
          />
          <input
            type="text"
            placeholder="Please enter your client Secret"
            value={clientSecret}
            onChange={handleSecretChange}
            className='search-input'
          />
        </Modal>
      }

    </>);
};

export default Login;
