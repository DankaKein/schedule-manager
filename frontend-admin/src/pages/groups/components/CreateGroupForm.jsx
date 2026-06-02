import styles from "../../pages.module.css";
import { handlers, registerSubmit } from "../../../core/handlers";
import { render } from "../../../core/render";
import GroupsPage from "../GroupsPage";
import { createGroup } from "../../../api/groups";
import { ui } from "../../../utils/dom";

function validateGroup(name) {
  const trimmed = name?.trim() ?? "";
  if (trimmed.length === 0) {
    return { isValid: false, message: "Название группы не может быть пустым" };
  }
  if (trimmed.length > 15) {
    return {
      isValid: false,
      message: "Название группы не должно превышать 15 символов",
    };
  }
  return { isValid: true, message: "" };
}

export default function CreateGroupForm() {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const groupName = formData.get("name");

    const validation = validateGroupName(groupName);
    if (!validation.isValid) {
      ui.showFlashMessage({ type: "error", message: validation.message });
      return;
    }

    const data = {
      name: groupName,
      abbreviation: formData.get("abbreviation"),
      yearOfAdmission: formData.get("yearOfAdmission"),
    };

    const result = await createGroup(data);
    ui.closeModal();
    ui.showFlashMessage(result);
    render("#main", <GroupsPage />);
  };

  return (
    <form class={styles.form} onSubmit={onSubmit}>
      <h3>Добавить группу</h3>
      <input type="text" name="name" placeholder="Название группы" required />
      <input
        type="text"
        name="yearOfAdmission"
        placeholder="Год поступления"
        required
      />
      <input type="text" name="abbreviation" placeholder="Сокращение" />
      <button type="submit">Добавить</button>
    </form>
  );
}
