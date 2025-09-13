import { getCurrentLocation } from './geolocation';
import { describe, it, vi, expect, beforeAll, afterAll } from 'vitest';

describe('getlocation.js', () => {
    const mockGeolocation = {
        getCurrentPosition: vi.fn((success) => {
            success({ coords: { latitude: 53.55, longitude: 9.99 } });
        }),
        watchPosition: vi.fn(),
    };

    beforeAll(() => {
        Object.defineProperty(navigator, 'geolocation', {
            value: mockGeolocation,
            configurable: true,
        });
    });

    afterAll(() => {
        vi.restoreAllMocks(); // clean up
    });


    it('returns geolocation', async () => {
        const location = await getCurrentLocation();
        expect(location).toEqual({latitude: 53.55, longitude: 9.99});
    });

    it('handles error', async () => {
        const rejectionExceptionMessage = {
            code: 1,
            message: 'User denied Geolocation',
        };

        mockGeolocation.getCurrentPosition.mockImplementationOnce((_, error) => {
                return error(rejectionExceptionMessage);
            }
        );

        await expect(getCurrentLocation()).rejects.toEqual(rejectionExceptionMessage);
    });
});