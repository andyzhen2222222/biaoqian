import { useParams } from 'react-router-dom'
import { Card, Descriptions, Tag } from 'antd'

export function PublicDocPage() {
  const { docNo } = useParams()

  return (
    <div className="public-doc-page">
      <Card title={`EU Declaration of Conformity`} className="public-doc-card">
        <p className="doc-no">声明编号：{docNo}</p>
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="产品名称">Bluetooth Earbuds</Descriptions.Item>
          <Descriptions.Item label="型号">RR202605-01</Descriptions.Item>
          <Descriptions.Item label="制造商">Example Tech Co., Ltd.</Descriptions.Item>
          <Descriptions.Item label="欧盟责任人">Example EU Representative GmbH</Descriptions.Item>
        </Descriptions>
        <div className="public-doc-regulations" style={{ marginTop: 24 }}>
          <h4>适用法规</h4>
          <Tag>GPSR 2023/988</Tag>
          <Tag>RoHS 2011/65/EU</Tag>
          <Tag>WEEE 2012/19/EU</Tag>
          <Tag>RED 2014/53/EU</Tag>
          <Tag>Battery Reg. 2023/1542</Tag>
        </div>
        <p className="public-disclaimer" style={{ marginTop: 24, color: '#666', fontSize: 12 }}>
          本页面由哪吒AI标签生成，仅供参考，不构成法律意见。
        </p>
      </Card>
    </div>
  )
}
