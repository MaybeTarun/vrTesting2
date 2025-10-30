function initApp() {
  const player = new hisplayer.HisPlayer();
  const config = {
    licenseKey: "pxu6tm65psc4",
    div: document.getElementById('player'),
    src: 'https://stream.mux.com/r9uNfQUUoa2lKvxHxBkgha1FG1sErKCezp8Av15tPSU.m3u8',
    ui: {
      enabled: true,
    },
  };
  player.init(config);

  // Wait until player is ready before toggling VR
  player.on('ready', function () {
    // Get VRManager from player
    const vrManager = player.getVRManager();
    // Optional: Create a button in your UI to toggle VR mode
    const vrButton = document.createElement('button');
    vrButton.textContent = 'Toggle VR Mode';
    document.body.appendChild(vrButton);

    vrButton.addEventListener('click', function () {
      vrManager.toggleStereoscopicMode(); // This switches VR mode on/off
    });

    // Optionally enable device motion for mobile VR navigation
    // vrManager.toggleDeviceMotion();
  });
}

document.addEventListener('DOMContentLoaded', initApp);
