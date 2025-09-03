import { getAccommodations, createAccommodation, updateAccommodation } from './accommodationService';
import api from './api';

jest.mock('./api');

describe('Accommodation Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('getAccommodations debería hacer GET y retornar data', async () => {
    const mockData = [{ id: 1, name: 'Hotel Central', address: 'San Salvador' }];
    api.get.mockResolvedValueOnce({ data: mockData });

    const result = await getAccommodations();

    expect(api.get).toHaveBeenCalledWith('/api/V1/accomodations');
    expect(result).toEqual(mockData);
  });

  it('createAccommodation debería hacer POST y retornar data', async () => {
    const newAlojamiento = { name: 'Hotel Nuevo', address: 'Santa Ana' };
    const mockResponse = { id: 2, ...newAlojamiento };

    api.post.mockResolvedValueOnce({ data: mockResponse });

    const result = await createAccommodation(newAlojamiento);

    expect(api.post).toHaveBeenCalledWith('/api/V1/accomodation', newAlojamiento);
    expect(result).toEqual(mockResponse);
  });

  it('updateAccommodation debería hacer PUT y retornar data', async () => {
    const id = 3;
    const updated = { name: 'Hotel Actualizado', address: 'La Libertad' };
    const mockResponse = { id, ...updated };

    api.put.mockResolvedValueOnce({ data: mockResponse });

    const result = await updateAccommodation(id, updated);

    expect(api.put).toHaveBeenCalledWith(`/api/V1/accomodation/${id}`, updated);
    expect(result).toEqual(mockResponse);
  });
});
