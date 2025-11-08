import classes from "./Button.module.css";

export default function Button(props) {
  console.log("button render");
  return (
    <button
      disabled={props.disabled ? true : false}
      className={
        props.isActive
          ? `${classes.clickButton} ${classes.isActive}`
          : classes.clickButton
      }
      onClick={props.onClick}
    >
      {props.text}
    </button>
  );
}
