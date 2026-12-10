import { deptColor } from "../constants.js";
import { initials } from "../utils.js";

export default function Avatar({ name, department, size = 36 }) {
  return (
    <span className="avatar" style={{ width: size, height: size, background: deptColor(department), fontSize: size * 0.36 }}>
      {initials(name)}
    </span>
  );
}
