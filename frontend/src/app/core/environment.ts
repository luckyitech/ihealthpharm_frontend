
export class Environment {

  //url = 'http://52.66.188.47:6027/ihealthpharmservice/';


  // url = 'http://localhost:6027/ihealthpharmservice/';


  // url = 'http://192.168.8.100:6009/ihealthpharmservice/';
  // url = 'http://localhost:6009/ihealthpharmservice/';
  // url = 'http://ipharmke.com:6009/ihealthpharmservice/';
  // url = 'http://ipharmke.com/ihealthpharmservice/';
  // url = 'https://ipharmke.com/ihealthpharmservice/';

  // Relative: the screens call the backend on the same address they were loaded
  // from. Works wherever the backend is served under /ihealthpharmservice/ on the
  // same host and port as the screens - the pharmacy PC (Tomcat, port 8080) and
  // ipharmke.com (IIS forwards /ihealthpharmservice). One build fits both, and it
  // avoids the CORS failure of calling another port.
  url = '/ihealthpharmservice/';

}
