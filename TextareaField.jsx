import * as React from "react";

function TextareaField(props) {
  function classes() {
    let cls = "textarea-field";
    if (props.hover) cls = cls + " textarea-field--hover";
    if (props.focused) cls = cls + " textarea-field--focused";
    if (props.typing) cls = cls + " textarea-field--typing";
    if (props.filledIn) cls = cls + " textarea-field--filledIn";
    if (props.error) cls = cls + " textarea-field--error";
    if (props.disabled) cls = cls + " textarea-field--disabled";
    return cls;
  }

  return (
    <>
      <div
      role="textbox"
      className={classes()}
      data-hover={props.hover || undefined}
      data-focused={props.focused || undefined}
      data-typing={props.typing || undefined}
      data-filledIn={props.filledIn || undefined}
      data-error={props.error || undefined}
      data-showLabel={props.showLabel !== false ? true : undefined}
      data-showDescription={props.showDescription !== false ? true : undefined}
      data-showError={props.showError !== false ? true : undefined}
      data-showIcon={props.showIcon ? true : undefined}
      data-showTitle={props.showTitle ? true : undefined}
      data-showDragIcon={props.showDragIcon !== false ? true : undefined}
    >
      {props.showLabel !== false ? (
        <label className="textarea-field__label" htmlFor="textarea-field-input">
          {props.label || "Label"}
        </label>
      ) : null}
      {props.showDescription !== false ? (
        <span className="textarea-field__description">
          {props.description || "Description"}
        </span>
      ) : null}
      <div className="textarea-field__input">
        <div className="textarea-field__input__text">
          <span className="textarea-field__input__text__body">
            {props.body || "Body"}
          </span>
        </div>
        {props.showDragIcon !== false ? (
          <span className="textarea-field__input__drag-icon">
            <span className="textarea-field__input__drag-icon__notches">
              <span className="textarea-field__input__drag-icon__notches__notches">
                <span className="textarea-field__input__drag-icon__notches__notches__vector">
                  <img src="./assets/input-notches.svg" alt="" />
                </span>
              </span>
            </span>
          </span>
        ) : null}
        {props.focused ? (
          <span className="textarea-field__input__line-1637">
            <img src="./assets/input-line-1637.svg" alt="" />
          </span>
        ) : null}
      </div>
      {props.showError !== false ? (
        <span className="textarea-field__error">{props.error || "Error"}</span>
      ) : null}
    </div>
      <style>{`
.textarea-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 192px;
  width: 240px;
  transition: all 300ms ease-out;
  border: none !important;
  outline: none;
  outline-offset: 2px;
}

.textarea-field:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.textarea-field__label {
  height: 14px;
  width: 240px;
  align-self: stretch;
  font-family: "Host Grotesk", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 14px;
  color: #2F353B;
}

.textarea-field__description {
  height: 20px;
  width: 240px;
  align-self: stretch;
  font-family: "Host Grotesk", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20.02px;
  color: #768494;
}

.textarea-field__input {
  display: flex;
  flex-direction: row;
  gap: 16px;
  padding: 12px 12px 12px 12px;
  height: 120px;
  width: 240px;
  align-self: stretch;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.7);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  backdrop-filter: blur(10px);
  cursor: text;
}

.textarea-field__input__text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  height: 96px;
  flex-grow: 1;
  width: 100px;
  align-self: auto;
}

.textarea-field__input__text__body {
  height: 96px;
  width: 216px;
  align-self: stretch;
  font-family: "Host Grotesk", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20.02px;
  color: #768494;
}

.textarea-field__input__drag-icon {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 7.5px;
  height: 14px;
  width: 14px;
  position: absolute;
  right: 0;
  bottom: 0;
  align-self: auto;
  overflow: hidden;
  cursor: grab;
}

.textarea-field__input__drag-icon img,
.textarea-field__input__drag-icon svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.textarea-field__input__drag-icon__notches {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 10px;
  height: 14px;
  width: 14px;
  align-self: auto;
  color: #2F353B;
}

.textarea-field__input__drag-icon__notches__notches {
  height: 14px;
  width: 14px;
  align-self: auto;
  color: #2F353B;
}

.textarea-field__input__drag-icon__notches__notches__vector {
  height: 9.1875px;
  width: 9.1875px;
  border: 1.3100000619888306px solid #2F353B !important;
}

.textarea-field__error {
  height: 14px;
  width: 240px;
  align-self: stretch;
  font-family: "Host Grotesk", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 14px;
  color: #EC221F;
}

.textarea-field[data-hover] .textarea-field__input {
  box-shadow: inset 0 0 0 1.5px #D6DADF;
}

.textarea-field[data-hover] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-hover] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
}

.textarea-field[data-focus] {
  transition: unset;
}

.textarea-field[data-focus] .textarea-field__input {
  box-shadow: inset 0 0 0 1.5px #4432BF;
}

.textarea-field[data-focus] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-focus] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #ADB5BF;
}

.textarea-field[data-focus] .textarea-field__input__line-1637 {
  height: 20px;
  width: 8.742281352169812e-7px;
  position: absolute;
  left: -417px;
  top: 902px;
  align-self: auto;
  border: 1px solid #1559EA !important;
  transform: rotate(-1.57deg);
  transform-origin: center;
}

.textarea-field[data-typing] .textarea-field__input {
  box-shadow: inset 0 0 0 1.5px #4432BF;
}

.textarea-field[data-typing] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-typing] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #2F353B;
}

.textarea-field[data-filled] {
  transition: unset;
}

.textarea-field[data-filled] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-filled] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #2F353B;
}

.textarea-field[data-filled][data-hover] {
  transition: unset;
}

.textarea-field[data-filled][data-hover] .textarea-field__input {
  box-shadow: inset 0 0 0 1.5px #D6DADF;
}

.textarea-field[data-filled][data-hover] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-filled][data-hover] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #2F353B;
}

.textarea-field[data-error] {
  transition: unset;
}

.textarea-field[data-error] .textarea-field__input {
  box-shadow: inset 0 0 0 1.5px #EC221F;
}

.textarea-field[data-error] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[data-error] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #2F353B;
}

.textarea-field[disabled] {
  cursor: not-allowed;
  transition: unset;
}

.textarea-field[disabled] .textarea-field__label {
  color: #CACACA;
}

.textarea-field[disabled] .textarea-field__description {
  color: #CACACA;
}

.textarea-field[disabled] .textarea-field__input {
  background-color: #DBDBDB;
  box-shadow: inset 0 0 0 1px #B8B8B8;
  backdrop-filter: unset;
}

.textarea-field[disabled] .textarea-field__input__text {
  align-self: stretch;
}

.textarea-field[disabled] .textarea-field__input__text__body {
  flex-grow: 1;
  width: 100%;
  color: #A6A6A6;
}
`}</style>
    </>
  );
}

export default TextareaField;
