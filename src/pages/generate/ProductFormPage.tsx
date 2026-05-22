import { useNavigate } from 'react-router-dom'
import {
  Form,
  Input,
  Select,
  Radio,
  Checkbox,
  Button,
  Alert,
  Row,
  Col,
  Upload,
  message,
} from 'antd'
import { InboxOutlined, WarningOutlined } from '@ant-design/icons'
import { useGenerateStore } from '../../store/generateStore'
import { PRODUCT_CATEGORIES } from '../../constants/categories'
import { PLATFORM_MAP } from '../../constants/platforms'
import { DisclaimerModal } from '../../components/common/DisclaimerModal'
import { PackagingMaterialPanel } from '../../components/generate/PackagingMaterialPanel'
import { PlatformEanPanel } from '../../components/generate/PlatformEanPanel'
import { PlatformExtraFieldsPanel } from '../../components/generate/PlatformExtraFieldsPanel'
import { useState } from 'react'

const { TextArea } = Input
const { Dragger } = Upload

export function ProductFormPage() {
  const navigate = useNavigate()
  const { platforms, product, updateProduct, disclaimerAccepted, setDisclaimerAccepted } =
    useGenerateStore()
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [form] = Form.useForm()

  const initial = product ?? {
    sku: 'RR202605-01',
    nameCn: '无线蓝牙耳机',
    nameEn: 'Wireless Radio',
    categoryId: 'electronics',
    materials: 'ABS塑料, 锂电池',
    usage: '日常聆听音乐及通话',
    isElectrical: true,
    hasBattery: true,
    wirelessType: 'bluetooth',
    batchNo: 'LB202605-01',
    originCountry: 'China',
  }

  const onFinish = () => {
    if (!disclaimerAccepted) {
      setShowDisclaimer(true)
      return
    }
    navigate('/ai-label/generate/ai')
  }

  const handleGenerateClick = () => {
    form.validateFields().then((values) => {
      updateProduct(values)
      if (!disclaimerAccepted) {
        setShowDisclaimer(true)
      } else {
        navigate('/ai-label/generate/ai')
      }
    })
  }

  return (
    <div className="page generate-page">
      <h1 className="page-title">
        填写产品信息
        {platforms.length > 0 && (
          <span className="platform-tag">
            {platforms.map((id) => PLATFORM_MAP[id]?.name).join(' / ')}
          </span>
        )}
      </h1>
      <p className="page-desc">标签生成 · 第 2 步 / 共 5 步</p>

      <Form
        form={form}
        layout="vertical"
        initialValues={initial}
        onValuesChange={(_, all) => updateProduct(all)}
        onFinish={onFinish}
        className="product-form"
      >
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              label="产品名称"
              name="nameCn"
              rules={[{ required: true, message: '请输入产品名称' }]}
            >
              <Input maxLength={50} showCount />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="产品型号/代码"
              name="sku"
              rules={[{ required: true, message: '请输入SKU' }]}
            >
              <Input maxLength={30} showCount />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item label="产品名称（英文）" name="nameEn" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="EAN/GTIN" name="ean">
              <Input placeholder="选填" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="产品类别"
          name="categoryId"
          rules={[{ required: true }]}
        >
          <Select
            options={PRODUCT_CATEGORIES.map((c) => ({
              value: c.id,
              label: c.label,
            }))}
          />
        </Form.Item>

        <Alert
          type="warning"
          showIcon
          message="产品类别将影响系统推荐的合规项与警示语，请准确选择。"
          style={{ marginBottom: 16 }}
        />

        <Form.Item label="产品属性">
          <Form.Item name="isElectrical" noStyle valuePropName="checked">
            <Checkbox>带电（标准插头/电机等）</Checkbox>
          </Form.Item>
          <Form.Item name="hasBattery" noStyle valuePropName="checked">
            <Checkbox>含电池（内置锂电池等）</Checkbox>
          </Form.Item>
        </Form.Item>

        <Form.Item name="wirelessType" label="无线类型">
          <Radio.Group>
            <Radio value="none">无</Radio>
            <Radio value="bluetooth">蓝牙</Radio>
            <Radio value="wifi">Wi-Fi</Radio>
            <Radio value="cellular">蜂窝</Radio>
            <Radio value="nfc">NFC</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item noStyle shouldUpdate>
          {({ getFieldValue }) =>
            getFieldValue('hasBattery') ? (
              <Alert
                icon={<WarningOutlined />}
                type="warning"
                message="含电池产品需标注电池回收标识，并适用 Battery Regulation (EU) 2023/1542"
                style={{ marginBottom: 16 }}
              />
            ) : null
          }
        </Form.Item>

        <Form.Item
          label="主要材质"
          name="materials"
          rules={[{ required: true, message: '请填写材质' }]}
        >
          <TextArea rows={2} placeholder="例如：ABS塑料、不锈钢" />
        </Form.Item>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item label="输入电压" name="voltageInput">
              <Input placeholder="带电产品建议填写，如 5V DC" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="功率" name="power">
              <Input placeholder="例如：10W" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="产品用途和使用场景"
          name="usage"
          rules={[{ required: true }]}
        >
          <TextArea rows={2} />
        </Form.Item>

        <Form.Item label="生产批次" name="batchNo" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="原产国" name="originCountry" rules={[{ required: true }]}>
          <Select
            options={[
              { value: 'China', label: 'China 中国' },
              { value: 'Vietnam', label: 'Vietnam 越南' },
            ]}
          />
        </Form.Item>

        <Form.Item label="产品图片（可选）">
          <Dragger maxCount={1} beforeUpload={() => false}>
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p>点击或拖拽上传 PNG/JPG，用于标签预览</p>
          </Dragger>
        </Form.Item>
      </Form>

      <PackagingMaterialPanel />
      <PlatformEanPanel />
      <PlatformExtraFieldsPanel />

      <div className="page-actions">
          <Button onClick={() => navigate('/ai-label/generate/platform')}>上一步</Button>
          <Button type="primary" size="large" onClick={handleGenerateClick}>
            生成并预览
          </Button>
        </div>

      <DisclaimerModal
        open={showDisclaimer}
        onAccept={() => {
          setDisclaimerAccepted(true)
          setShowDisclaimer(false)
          message.success('已确认免责声明')
          navigate('/ai-label/generate/ai')
        }}
        onCancel={() => setShowDisclaimer(false)}
      />
    </div>
  )
}
