import CreateCabinForm from "./CreateCabinForm";
import Modal from "../../ui/Modal";
import { HiXMark } from "react-icons/hi2";
import { Button } from "grid-ui";

export default function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Open>
          <Button>Add new Cabin</Button>
        </Modal.Open>

        <Modal.Overlay>
          <Modal.Content>
            <Modal.Close>
              <HiXMark />
            </Modal.Close>
            <CreateCabinForm />
          </Modal.Content>
        </Modal.Overlay>
      </Modal>
    </div>
  );
}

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
