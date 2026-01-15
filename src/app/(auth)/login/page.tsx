'use client';

import React, { Fragment } from 'react';
import { Col, Container, Row } from 'reactstrap';
import Image from 'next/image';
import LoginForm from '@/Component/Pages/Auth/LoginForm';

const LoginTwo = () => {
  return (
    <Fragment>
      <section>
        <Container fluid={true} className='p-0'>
          <Row className='m-0'>
            <Col xl='7' className='p-0'>
              <Image
                width={1090}
                height={930}
                className='bg-img-cover bg-center'
                src="/assets/images/login/2.jpg"
                alt='loginpage'
                style={{ height: '100%', objectFit: 'cover' }}
              />
            </Col>
            <Col xl='5' className='p-0'>
              <LoginForm />
            </Col>
          </Row>
        </Container>
      </section>
    </Fragment>
  );
};

export default LoginTwo;
