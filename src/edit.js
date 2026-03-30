import {
  AlignmentToolbar,
  BlockControls,
  InspectorControls,
  useBlockProps,
} from "@wordpress/block-editor";
import {
  Button,
  Flex,
  FlexBlock,
  FlexItem,
  Icon,
  PanelBody,
  PanelRow,
  TextControl,
} from "@wordpress/components";
import { starEmpty, starFilled } from "@wordpress/icons";
// import { Icon } from "@wordpress/icons";
import { ChromePicker } from "react-color";
import "./editor.scss";
export default function Edit(props) {
  const blockProps = useBlockProps();
  function updateQuestion(value) {
    props.setAttributes({ question: value });
  }

  function deleteAnswer(indexToDelete) {
    const newAnswers = props.attributes.answers.filter(function (x, index) {
      return index != indexToDelete;
    });
    props.setAttributes({ answers: newAnswers });

    if (indexToDelete == props.attributes.correctAnswer) {
      props.setAttributes({ correctAnswer: undefined });
    }
  }

  function markAsCorrect(index) {
    props.setAttributes({ correctAnswer: index });
  }

  return (
    <div {...blockProps}>
      <div
        className="paying-attention-edit-block"
        style={{ backgroundColor: props.attributes.bgColor }}
      >
        <BlockControls>
          <AlignmentToolbar
            value={props.attributes.theAlignment}
            onChange={(x) => props.setAttributes({ theAlignment: x })}
          />
        </BlockControls>
        <InspectorControls>
          <PanelBody title="Background Color" initialOpen={true}>
            <PanelRow>
              <ChromePicker
                color={props.attributes.bgColor}
                onChangeComplete={(x) =>
                  props.setAttributes({ bgColor: x.hex })
                }
                disableAlpha={true}
              />
            </PanelRow>
          </PanelBody>
        </InspectorControls>
        <TextControl
          label="Question:"
          value={props.attributes.question}
          onChange={updateQuestion}
          style={{ fontSize: "20px" }}
        />
        <p style={{ fontSize: "13px", margin: "20px 0 8px 0" }}>Answers:</p>
        {props.attributes.answers.map(function (answer, index) {
          return (
            <Flex>
              <FlexBlock>
                <TextControl
                  autoFocus={answer == undefined}
                  value={answer}
                  onChange={(newValue) => {
                    const newAnswers = props.attributes.answers.concat([]);
                    newAnswers[index] = newValue;
                    props.setAttributes({ answers: newAnswers });
                  }}
                />
              </FlexBlock>
              <FlexItem>
                <Button onClick={() => markAsCorrect(index)}>
                  <Icon
                    className="mark-as-correct"
                    icon={
                      props.attributes.correctAnswer == index
                        ? starFilled
                        : starEmpty
                    }
                  />
                </Button>
              </FlexItem>
              <FlexItem>
                <Button
                  isLink
                  className="attention-delete"
                  onClick={() => deleteAnswer(index)}
                >
                  Delete
                </Button>
              </FlexItem>
            </Flex>
          );
        })}
        <Button
          isPrimary
          onClick={() => {
            props.setAttributes({
              answers: props.attributes.answers.concat([undefined]),
            });
          }}
        >
          Add another answer
        </Button>
      </div>
    </div>
  );
}
