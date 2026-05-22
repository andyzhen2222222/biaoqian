import { Modal, Button } from 'antd'
import { DISCLAIMER_TEXT } from '../../constants/categories'

interface DisclaimerModalProps {
  open: boolean
  onAccept: () => void
  onCancel?: () => void
}

export function DisclaimerModal({ open, onAccept, onCancel }: DisclaimerModalProps) {
  return (
    <Modal
      title="免责声明"
      open={open}
      onCancel={onCancel}
      footer={
        <Button type="primary" size="large" onClick={onAccept}>
          我已阅读并同意
        </Button>
      }
      width={640}
      centered
      destroyOnHidden
    >
      <div className="disclaimer-box">
        <h4>哪吒AI标签 - 免责声明（摘要版）</h4>
        <p>{DISCLAIMER_TEXT}</p>
        <ul>
          <li>系统根据您输入的产品信息（品类、材质等）生成内容</li>
          <li>您需对输入信息的准确性负责</li>
          <li>使用前请人工审核并确认所有标签与声明内容</li>
        </ul>
      </div>
    </Modal>
  )
}
