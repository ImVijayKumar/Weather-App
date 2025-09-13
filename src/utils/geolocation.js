const getCurrentLocation = () => {
    return new Promise((resolve, error) => {
        const success = (position) => {
            const { latitude, longitude } = position.coords;
            resolve({ latitude, longitude });
        };

        const errorHandler = (err) => {
            error(err);
        };

        navigator.geolocation.getCurrentPosition(success, errorHandler);
    });
};

export { getCurrentLocation };