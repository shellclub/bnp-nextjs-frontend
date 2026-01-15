'use client';
import React, { Fragment, useState } from 'react';
import { Button, Form, FormGroup, Input, InputGroup, InputGroupText, Label } from 'reactstrap';
import { Mail, Lock } from 'react-feather';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [togglePassword, setTogglePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const result = await signIn('credentials', {
      redirect: false,
      username,
      password,
    });
    if (result?.error) {
      setIsLoading(false);
      // Optional: Show error message
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <Fragment>
      <div className='login-card'>
        <Form className='theme-form login-form' onSubmit={handleLogin}>
          <div className="text-center mb-4">
            <h4>ลงชื่อเข้าใช้งาน</h4>
            <h6>บริษัท บุญณรงค์อุตสาหกรรมพลาสติก จำกัด</h6>
          </div>
          <FormGroup>
            <Label>ชื่อผู้ใช้</Label>
            <InputGroup>
              <InputGroupText>
                <Mail />
              </InputGroupText>
              <Input
                type='text'
                required
                placeholder='กรอกชื่อผู้ใช้'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </InputGroup>
          </FormGroup>
          <FormGroup>
            <Label>รหัสผ่าน</Label>
            <InputGroup>
              <InputGroupText>
                <Lock />
              </InputGroupText>
              <Input
                type={togglePassword ? 'text' : 'password'}
                required
                placeholder='*********'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className='show-hide' onClick={() => setTogglePassword(!togglePassword)}>
                <span className={togglePassword ? '' : 'show'}> </span>
              </div>
            </InputGroup>
          </FormGroup>
          <FormGroup>
            <Button className='btn-block' color='primary' type='submit' disabled={isLoading}>
              {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </Button>
          </FormGroup>
        </Form>
      </div>
    </Fragment>
  );
};
export default LoginForm;
