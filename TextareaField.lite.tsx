import { useStore } from '@builder.io/mitosis';

export default function TextareaField(props) {
  const state = useStore({
    get classes() {
      let cls = 'textarea-field';
      if (props.hover) cls = cls + ' textarea-field--hover';
      if (props.focused) cls = cls + ' textarea-field--focused';
      if (props.typing) cls = cls + ' textarea-field--typing';
      if (props.filledIn) cls = cls + ' textarea-field--filledIn';
      if (props.error) cls = cls + ' textarea-field--error';
      if (props.disabled) cls = cls + ' textarea-field--disabled';
      return cls;
    }
  });

  return (
    <div
      class={state.classes}
      role="textbox"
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
      {props.showLabel !== false && (
        <label class="textarea-field__label" for="textarea-field-input">
          {props.label || 'Label'}
        </label>
      )}
      {props.showDescription !== false && (
        <span class="textarea-field__description">{props.description || 'Description'}</span>
      )}
      <div class="textarea-field__input">
        <div class="textarea-field__input__text">
          <span class="textarea-field__input__text__body">{props.body || 'Body'}</span>
        </div>
        {props.showDragIcon !== false && (
          <span class="textarea-field__input__drag-icon">
            <span class="textarea-field__input__drag-icon__notches">
              <span class="textarea-field__input__drag-icon__notches__notches">
                <span class="textarea-field__input__drag-icon__notches__notches__vector">
                  <img src="./assets/input-notches.svg" alt="" />
                </span>
              </span>
            </span>
          </span>
        )}
        {props.focused && (
          <span class="textarea-field__input__line-1637">
            <img src="./assets/input-line-1637.svg" alt="" />
          </span>
        )}
      </div>
      {props.showError !== false && (
        <span class="textarea-field__error">{props.error || 'Error'}</span>
      )}
    </div>
  );
}