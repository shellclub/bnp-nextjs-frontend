import { Card, CardBody, Col } from 'reactstrap';
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';
import { Polylines } from '@/Constant';
import { Center, ContainerStyle } from '@/Data/Maps';
import CardHeaderCommon from '@/CommonComponents/CardHeaderCommon';

const PolylineMaps = () => {
  // const { isLoaded } = useJsApiLoader({
  //   id: "google-map-script",
  //   googleMapsApiKey: "https://maps.googleapis.com/maps/api/js?key=your_api_key",
  // });
  return (
    <Col lg='6' md='12'>
      <Card>
        <CardHeaderCommon title={Polylines} />
        <CardBody>
          <div className='map-js-height'>
            <div id='gmap-simple' className='map-block'>
             <GoogleMap mapContainerStyle={ContainerStyle} center={Center} zoom={10}></GoogleMap> 
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default PolylineMaps;
