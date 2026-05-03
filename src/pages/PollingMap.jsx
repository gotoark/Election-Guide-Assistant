import { useState, useCallback, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { GOOGLE_MAPS_API_KEY, MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM } from '../config/maps';
import { pollingBooths, majorCities } from '../data/pollingBooths';
import Button from '../components/UI/Button';
import './PollingMap.css';

const mapContainerStyle = {
  width: '100%',
  height: '500px',
  borderRadius: '16px',
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: true,
  styles: [
    { featureType: 'poi', stylers: [{ visibility: 'simplified' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  ],
};

export default function PollingMap() {
  const [selectedBooth, setSelectedBooth] = useState(null);
  const [mapCenter, setMapCenter] = useState(MAP_DEFAULT_CENTER);
  const [searchCity, setSearchCity] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState('');

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  const handleLocateMe = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(loc);
        setMapCenter(loc);
        setLocationError('');
      },
      () => {
        setLocationError('Unable to access your location. Please enable location services.');
      }
    );
  }, []);

  const handleCitySearch = useCallback(() => {
    const city = majorCities.find(
      (c) => c.name.toLowerCase() === searchCity.trim().toLowerCase()
    );
    if (city) {
      setMapCenter({ lat: city.lat, lng: city.lng });
      setSearchCity('');
    }
  }, [searchCity]);

  const nearbyBooths = useMemo(() => {
    const center = userLocation || mapCenter;
    return pollingBooths
      .map((booth) => ({
        ...booth,
        distance: Math.sqrt(
          Math.pow(booth.lat - center.lat, 2) + Math.pow(booth.lng - center.lng, 2)
        ),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 10);
  }, [mapCenter, userLocation]);

  // Fallback when Maps API key is not configured
  const renderMapFallback = () => (
    <div className="map-fallback" id="map-fallback">
      <div className="map-fallback-icon">🗺️</div>
      <h3>Google Maps Integration</h3>
      <p>
        {loadError
          ? 'Unable to load Google Maps. Please check your API key configuration.'
          : 'Add your Google Maps API key in src/config/maps.js to enable the interactive map.'}
      </p>
      <div className="map-fallback-booths">
        <h4>📍 Polling Booths Directory</h4>
        <div className="booth-list-fallback">
          {pollingBooths.map((booth) => (
            <div key={booth.id} className="booth-item-fallback">
              <div className="booth-name">{booth.name}</div>
              <div className="booth-address">{booth.address}</div>
              <div className="booth-meta">
                <span>🕐 {booth.timings}</span>
                <span>🏛️ {booth.constituency}</span>
              </div>
              <div className="booth-facilities">
                {booth.facilities.map((f, i) => (
                  <span key={i} className="facility-tag">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="page map-page">
      <div className="container">
        <div className="map-header animate-fade-in-up">
          <h1 className="section-title">📍 Polling Booth Locator</h1>
          <p className="section-subtitle">
            Find your nearest polling station and get directions.
          </p>
        </div>

        <div className="map-controls animate-fade-in-up delay-1">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by city (e.g., Mumbai, Delhi, Bengaluru)"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCitySearch()}
              id="city-search-input"
              list="city-suggestions"
            />
            <datalist id="city-suggestions">
              {majorCities.map((c) => (
                <option key={c.name} value={c.name} />
              ))}
            </datalist>
            <Button variant="primary" onClick={handleCitySearch} id="search-city-btn">
              🔍 Search
            </Button>
          </div>
          <Button variant="secondary" onClick={handleLocateMe} icon="📍" id="locate-me-btn">
            Locate Me
          </Button>
        </div>

        {locationError && (
          <div className="location-error animate-fade-in">{locationError}</div>
        )}

        <div className="map-content animate-fade-in-up delay-2">
          {isLoaded && !loadError && GOOGLE_MAPS_API_KEY !== 'YOUR_GOOGLE_MAPS_API_KEY' ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={mapCenter}
              zoom={MAP_DEFAULT_ZOOM}
              options={mapOptions}
            >
              {userLocation && (
                <Marker
                  position={userLocation}
                  icon={{
                    path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z',
                    fillColor: '#4169E1',
                    fillOpacity: 1,
                    strokeWeight: 2,
                    strokeColor: '#fff',
                    scale: 1.5,
                    anchor: { x: 12, y: 24 },
                  }}
                  title="Your Location"
                />
              )}

              {nearbyBooths.map((booth) => (
                <Marker
                  key={booth.id}
                  position={{ lat: booth.lat, lng: booth.lng }}
                  onClick={() => setSelectedBooth(booth)}
                  title={booth.name}
                />
              ))}

              {selectedBooth && (
                <InfoWindow
                  position={{ lat: selectedBooth.lat, lng: selectedBooth.lng }}
                  onCloseClick={() => setSelectedBooth(null)}
                >
                  <div className="info-window">
                    <h4>{selectedBooth.name}</h4>
                    <p>{selectedBooth.address}</p>
                    <p><strong>Timings:</strong> {selectedBooth.timings}</p>
                    <p><strong>Constituency:</strong> {selectedBooth.constituency}</p>
                    <div className="info-facilities">
                      {selectedBooth.facilities.map((f, i) => (
                        <span key={i} className="info-facility">{f}</span>
                      ))}
                    </div>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${selectedBooth.lat},${selectedBooth.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="directions-link"
                    >
                      📍 Get Directions
                    </a>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            renderMapFallback()
          )}
        </div>

        {/* Booth List */}
        <div className="booth-list-section animate-fade-in-up delay-3">
          <h3 className="booth-list-title">📋 Nearby Polling Stations</h3>
          <div className="booth-grid">
            {nearbyBooths.map((booth) => (
              <div
                key={booth.id}
                className={`booth-card ${selectedBooth?.id === booth.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedBooth(booth);
                  setMapCenter({ lat: booth.lat, lng: booth.lng });
                }}
                id={`booth-${booth.id}`}
              >
                <div className="booth-card-header">
                  <span className="booth-icon">🏫</span>
                  <h4>{booth.name}</h4>
                </div>
                <p className="booth-card-address">{booth.address}</p>
                <div className="booth-card-meta">
                  <span>🕐 {booth.timings}</span>
                  <span>🏛️ {booth.constituency}</span>
                </div>
                <div className="booth-card-facilities">
                  {booth.facilities.map((f, i) => (
                    <span key={i} className="facility-chip">{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
