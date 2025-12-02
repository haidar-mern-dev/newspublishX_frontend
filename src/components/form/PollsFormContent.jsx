import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Button,
  InputLabel,
  Typography,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useState } from 'react';
import theme from 'theme';
import { CustomIconButton, CustomInput } from '../ui';

const PollsFormContent = ({ onClose }) => {
  const [questions, setQuestions] = useState([{ question: '', options: [''] }]);

  const handleQuestionChange = (index, event) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index].question = event.target.value;
    setQuestions(updatedQuestions);
  };

  const handleOptionChange = (qIndex, oIndex, event) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options[oIndex] = event.target.value;
    setQuestions(updatedQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: [''] }]);
  };

  const addOption = (qIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options.push('');
    setQuestions(updatedQuestions);
  };

  const removeOption = (qIndex, oIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].options.splice(oIndex, 1);
    setQuestions(updatedQuestions);
  };

  const removeQuestion = (qIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions.splice(qIndex, 1);
    setQuestions(updatedQuestions);
  };

  const handleSave = () => {
    // Implement save functionality
    onClose();
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ marginBottom: 2 }}>
        Polls
      </Typography>
      {questions.map((q, qIndex) => (
        <Box key={qIndex} mb={3}>
          <Box className="pollQuestion">
            <InputLabel
              sx={{
                transform: 'none',
                position: 'initial',
                marginBottom: theme.spacing(2),
              }}
              disableAnimation
            >{`Question ${qIndex + 1}`}</InputLabel>
            <CustomInput
              value={q.question}
              fullWidth
              onChange={(event) => handleQuestionChange(qIndex, event)}
            />
            {q.options.map((option, oIndex) => (
              <Box display="flex" alignItems="center" mb={1} key={oIndex}>
                <CustomInput
                  label={`Option ${oIndex + 1}`}
                  fullWidth
                  value={option}
                  onChange={(event) =>
                    handleOptionChange(qIndex, oIndex, event)
                  }
                />
                <CustomIconButton
                  onClick={() => removeOption(qIndex, oIndex)}
                  disabled={q.options.length <= 1}
                >
                  <DeleteIcon sx={{fontSize: '16px !important'}} />
                </CustomIconButton>
              </Box>
            ))}
            <Button onClick={() => addOption(qIndex)} variant="text">
              + Add Option
            </Button>
            <Button
              onClick={() => removeQuestion(qIndex)}
              variant="text"
              color="error"
            >
              Remove Question
            </Button>
          </Box>
        </Box>
      ))}
      <Button
        onClick={addQuestion}
        variant="contained"
        sx={{ marginBottom: 2 }}
      >
        + Add Question
      </Button>
      <Box display="flex" justifyContent="flex-end" mt={2}>
        <Button onClick={onClose} variant="outlined" sx={{ marginRight: 2 }}>
          Close
        </Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </Box>
    </Box>
  );
};

PollsFormContent.propTypes = {
  onClose: PropTypes.func.isRequired,
};

export default PollsFormContent;
