import axios from 'axios';

// 核心：设置后端接口基地址
const request = axios.create({
  baseURL: 'http://localhost:8080', // 后端服务地址+端口
  timeout: 5000, // 超时时间
  headers: {
    'Content-Type': 'application/json'
  }
});

export default request;