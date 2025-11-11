"use client";

import React from 'react';
import axios from "axios";
import {Form, Input, Button, message, Alert}  from "antd";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function page() {

  const router = useRouter();
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const onFinish = async (values) => {
    setErro(null);
    setCarregando(true);

    try {
      const { data } = await axios.post('/api/login', values);
      sessionStorage.setItem('usuario', JSON.stringify(data.usuario));
      message.success('Login realizado com sucesso!');
      router.push('/home');
    } catch (err) {
      // RF004: Exibir mensagem de erro
      setErro(
        err.response?.data?.erro || 
        'Erro ao conectar com o servidor.'
      );
    } finally {
      setCarregando(false);
    }
  };
  return (
    <div>
      {
        erro && (
          <Alert
            message='Erro'
            type='error'
            description={erro}
            onClose={() => setErro(null)}
          />
        )
      }
      <Form name='login' onFinish={onFinish}>
        <Form.Item
        label='nome'
        name='nome'
        rules={[{required: true, message:'Digite seu nome'}]}
        >
          <Input />
        </Form.Item>
    <Form.Item
        label='senha'
        name='senha'
        rules={[{required: true, message:'Digite sua senha'}]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button htmlType='submit' type='primary'>
            Entrar
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
