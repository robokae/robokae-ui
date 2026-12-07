import { ComponentProps } from "react";
import { Modal } from "../components/modal";
import { Meta, StoryObj } from "@storybook/react-webpack5";
import { Button } from "../components/button";
import { X } from "react-bootstrap-icons";

type StoryProps = ComponentProps<typeof Modal>;

const meta: Meta<typeof Modal> = {
  component: Modal,
  title: "Modal",
};

export default meta;
type Story = StoryObj<StoryProps>;

function ModalExample({ showOverlay = true }: { showOverlay?: boolean }) {
  return (
    <Modal.Root showOverlay={showOverlay}>
      <Modal.Trigger>
        <Button>Open modal</Button>
      </Modal.Trigger>
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>Modal title</Modal.Title>
          <Modal.Close>
            <X style={{ cursor: "pointer" }} size={32} />
          </Modal.Close>
        </Modal.Header>
        <p>
          Wafer cheesecake sesame snaps cake shortbread chocolate cake. Powder
          muffin chocolate jelly beans danish macaroon carrot cake jelly. Cake
          jelly-o dragée macaroon lollipop.
        </p>
      </Modal.Content>
    </Modal.Root>
  );
}

export const WithOverlay: Story = {
  render: () => {
    return <ModalExample />;
  },
};

export const NoOverlay: Story = {
  render: () => {
    return <ModalExample showOverlay={false} />;
  },
};
