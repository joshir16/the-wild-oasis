import CreateCabinForm from "./CreateCabinForm";
import { HiXMark } from "react-icons/hi2";
import { Button, Modal } from "@cassini-ui/react";

export default function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Trigger asChild>
          <Button>Add new Cabin</Button>
        </Modal.Trigger>
        <Modal.Content variant={"blur"} size={"xl"}>
          <Modal.Header>
            <Modal.Title>Add new Cabin:</Modal.Title>

            <Modal.Close asChild>
              <Button variant={"secondary"} size={"icon-sm"}>
                <HiXMark />
              </Button>
            </Modal.Close>
          </Modal.Header>

          <Modal.Body>
            <Modal.Consumer>
              {({ close }) => <CreateCabinForm onCloseModal={close} />}
            </Modal.Consumer>
          </Modal.Body>
        </Modal.Content>
      </Modal>
    </div>
  );
}

// export default function AddCabin() {
//   return (
//     <div>
//       <Modal>
//         <Modal.Open>
//           <Button>Add new Cabin</Button>
//         </Modal.Open>

//         <Modal.Overlay>
//           <Modal.Content>
//             <Modal.Close>
//               <HiXMark />
//             </Modal.Close>
//             <CreateCabinForm />
//           </Modal.Content>
//         </Modal.Overlay>
//       </Modal>
//     </div>
//   );
// }

// export default function AddCabin() {
//   const [isOpenModal, setIsOpenModal] = useState(false);

//   return (
//     <div>
//       <Button
//         onClick={() => setIsOpenModal((prev) => !prev)}
//         className="mr-auto"
//       >
//         Add new Cabin
//       </Button>

//       {isOpenModal && (
//         <Modal isOpen={isOpenModal}>
//           <Modal.Overlay onClose={() => setIsOpenModal(!isOpenModal)}>
//             <Modal.Content>
//               <Modal.Close onClick={() => setIsOpenModal(!isOpenModal)}>
//                 <HiXMark />
//               </Modal.Close>
//               <CreateCabinForm />
//             </Modal.Content>
//           </Modal.Overlay>
//         </Modal>
//       )}
//     </div>
//   );
// }
