import { FC } from "react";

interface SelectInputProps {
  type: "checkbox" | "radio";
  id: string;
  text: string;
  selectedOptions: string[];
  setSelectedOption: (newValue: string[]) => void;
  allowMultiple?: boolean;
}

const SelectInput: FC<SelectInputProps> = ({
  type,
  id,
  text,
  selectedOptions,
  setSelectedOption,
  allowMultiple,
}) => {
  const handleOptionChange = () => {
    if (!allowMultiple) {
      setSelectedOption([id]);
      return;
    }
    setSelectedOption(
      selectedOptions.includes(id)
        ? selectedOptions.filter((option) => option !== id)
        : [...selectedOptions, id]
    );
  };

  return (
    <div className="flex items-center gap-x-2">
      <input
        type={type}
        id={id}
        checked={selectedOptions.includes(id)}
        onChange={handleOptionChange}
        className="w-[15px] h-[15px] !rounded-xl !bg-transparent"
      />
      <label htmlFor={id}>{text}</label>
    </div>
  );
};

export default SelectInput;
