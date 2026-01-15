"use client";
import React, { Fragment } from 'react';
import { Card, CardBody, CardHeader, Col, Container, Row, Badge, Button } from 'reactstrap';
import DataTable from 'react-data-table-component';
import { Layers, Search } from 'react-feather';

const PingoPage = () => {
    // Dummy Data mimicking the screenshot
    const data = [
        {
            barcode: '20240510-12A1-02',
            lot: '20240510-12A1-02',
            product: 'VIAL BODY NO.7-F',
            before: 1750,
            good: 1500,
            bad: '',
            date: 'ไม่กำหนด',
            status: 'Pingo',
            type: 'ปกติ',
            id: 1
        },
        {
            barcode: '20240509-12A1-02',
            lot: '20240509-12A1-02',
            product: 'VIAL BODY NO.7-F',
            before: 1350,
            good: 1250,
            bad: '',
            date: 'ไม่กำหนด',
            status: 'Pingo',
            type: 'ปกติ',
            id: 2
        }
    ];

    const columns = [
        {
            name: 'Barcode',
            selector: (row: any) => row.barcode,
            cell: (row: any) => (
                <div className="text-center py-2">
                    {/* Placeholder for QR Code */}
                    <div style={{ width: 80, height: 80, background: '#f4f4f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Layers size={32} color="#000"/>
                    </div>
                </div>
            ),
            sortable: true,
            grow: 0,
        },
        { name: 'Lot No.', selector: (row: any) => row.lot, sortable: true },
        { name: 'ชื่อสินค้า', selector: (row: any) => row.product, sortable: true, grow: 2 },
        { name: 'ชิ้นงานก่อนวัด', selector: (row: any) => row.before, sortable: true },
        { name: 'ชิ้นงานดี', selector: (row: any) => row.good, sortable: true },
        { name: 'ชิ้นงานเสีย', selector: (row: any) => row.bad, sortable: true },
        { name: 'วันที่สรุป', selector: (row: any) => row.date, sortable: true },
        { 
            name: 'สถานะ', 
            cell: (row: any) => <Badge color="secondary" className="p-2 d-flex align-items-center"><Layers size={14} className="me-1"/> {row.status}</Badge>,
            sortable: true 
        },
        { name: 'ประเภท', selector: (row: any) => row.type, sortable: true },
        { 
            name: 'Action', 
            cell: (row: any) => <Button size="sm" color="dark">Action</Button>
        },
    ];

    return (
        <Fragment>
            <div className="page-header">
                <Row>
                    <Col sm="6">
                        <h3>แสดงงาน PINGO</h3>
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/dashboard">Home</a></li>
                            <li className="breadcrumb-item">จัดการจุด PINGO</li>
                            <li className="breadcrumb-item active">แสดงงาน PINGO</li>
                        </ol>
                    </Col>
                </Row>
            </div>
            
            <Container fluid={true}>
                <Row>
                    <Col sm="12">
                        <Card>
                             <CardHeader className="pb-0 d-flex justify-content-between">
                                <div className="d-flex gap-2">
                                     <Button color="success" size="sm">CSV</Button>
                                     <Button color="success" size="sm">Excel</Button>
                                     <Button color="success" size="sm">Print</Button>
                                </div>
                                <div className="d-flex align-items-center">
                                    <span className="me-2">Search:</span>
                                    <input type="text" className="form-control form-control-sm" />
                                </div>
                             </CardHeader>
                             <CardBody>
                                 <div className="table-responsive">
                                     <DataTable
                                        columns={columns}
                                        data={data}
                                        pagination
                                        highlightOnHover
                                        pointerOnHover
                                        subHeader={false}
                                        className="dataTables_wrapper"
                                     />
                                 </div>
                             </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Fragment>
    )
}
export default PingoPage;
