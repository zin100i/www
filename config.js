/* v1.5 Configuration Area */
const DASHBOARD_CONFIG = {
    // 공공데이터포털(data.go.kr)에서 발급받은 서비스키
    // 기상청 단기예보 및 미세먼지 API 통합 키
    SERVICE_KEY: 'Sr%2BbgC%2Faw2ENYqqt4hKC3dUFbplH%2FMhofsdqEeV5VQ3VeLeXfbG8O7WH%2BEZPJURzFZe0lamv24Z82AwwZCsKCA%3D%3D', 

    // 지역 설정 (기상청 격자 좌표) - 서울 종로 기준 (nx: 60, ny: 127)
    LOCATION: {
        STATION_NAME: '가산동',
        NX: 58,
        NY: 125
    },

    // 업데이트 주기 (30분)
    UPDATE_INTERVAL: 1800000
};