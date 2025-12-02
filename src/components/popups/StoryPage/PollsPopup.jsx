
import { Box, Typography } from '@mui/material';
import { useFormik } from 'formik';
import PropTypes from 'prop-types';
import { useState, useMemo } from 'react';
import * as Yup from 'yup';
import ReusableModal from '../../common/ReusableModal';
import TableComponent from '../../common/TableComponent';
import * as UiComponents from '../../ui';
import CustomAccordionPanel from '../../ui/CustomAccordionPanel';
import PollAnswerFields from './PollAnswerFields';
import QuizAnswerFields from './QuizAnswerFields';
import QuizResultFields from './QuizResultFields';

const PollsPopup = ({ open, handleClose, onSave }) => {
  const [quizType, setQuizType] = useState({ label: 'Poll', value: 'POLL' });
  const [questions, setQuestions] = useState([]);
  const [showNewQuestionForm, setShowNewQuestionForm] = useState(false);
  const [questionPanelOpen, setQuestionPanelOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [showNewResultForm, setShowNewResultForm] = useState(false);
  const [resultPanelOpen, setResultPanelOpen] = useState(false);

  const showResultSection = quizType?.value !== 'POLL';
  const isPollType = quizType?.value === 'POLL';
  const isKnowledgeQuiz = quizType?.value === 'KNOWLEDGE_QUIZ';

  // Dynamic validation schema for questions based on quiz type
  const questionValidationSchema = useMemo(() => {
    const baseSchema = {
      title: Yup.string().required('Question cannot be empty'),
    };

    if (isPollType) {
      baseSchema.options = Yup.array()
        .of(Yup.string().required('Answer cannot be empty'))
        .min(1, 'At least 1 answer is required');
    } else {
      baseSchema.options = Yup.array()
        .of(
          Yup.object().shape({
            title: Yup.string().required('Answer title cannot be empty'),
            imageAlt: Yup.string(),
            score: Yup.number(),
          })
        )
        .min(1, 'At least 1 answer is required');
    }

    return Yup.object(baseSchema);
  }, [isPollType]);

  // Validation schema for results
  const resultValidationSchema = useMemo(() => {
    const resultSchema = Yup.object().shape({
      title: Yup.string().required('Result title cannot be empty'),
      imageAlt: Yup.string(),
      content: Yup.string(),
      score: isKnowledgeQuiz ? Yup.number() : Yup.number(),
    });

    return Yup.object({
      results: Yup.array().of(resultSchema).min(1, 'At least 1 result is required'),
    });
  }, [isKnowledgeQuiz]);

  const formik = useFormik({
    initialValues: {
      title: '',
      options: [],
    },
    validationSchema: questionValidationSchema,
    onSubmit: (values, { resetForm }) => {
      const newId = questions.length
        ? Math.max(...questions.map((q) => q.id)) + 1
        : 1;
      setQuestions([
        ...questions,
        { id: newId, title: values.title, options: values.options },
      ]);
      resetForm();
      setShowNewQuestionForm(false);
    },
  });

  const resultFormik = useFormik({
    initialValues: {
      results: [],
    },
    validationSchema: resultValidationSchema,
    onSubmit: (values, { resetForm }) => {
      // Add id to each result
      const resultsWithIds = values.results.map((result, index) => {
        const newId = results.length + index + 1;
        return { ...result, id: newId };
      });
      setResults([...results, ...resultsWithIds]);
      resetForm();
      setShowNewResultForm(false);
    },
  });

  const handleAddOptionField = () => {
    if (isPollType) {
      formik.setFieldValue('options', [...formik.values.options, '']);
    } else {
      formik.setFieldValue('options', [
        ...formik.values.options,
        { title: '', image: null, imageAlt: '', score: '' },
      ]);
    }
  };

  const handleRemoveOptionField = (index) => {
    const newOptions = formik.values.options.filter((_, i) => i !== index);
    formik.setFieldValue('options', newOptions);
  };

  const handleAddResultField = () => {
    const newResult = {
      title: '',
      image: null,
      imageAlt: '',
      content: '',
    };
    if (isKnowledgeQuiz) {
      newResult.score = '';
    }
    resultFormik.setFieldValue('results', [...resultFormik.values.results, newResult]);
  };

  const handleRemoveResultField = (index) => {
    const newResults = resultFormik.values.results.filter((_, i) => i !== index);
    resultFormik.setFieldValue('results', newResults);
  };

  const handleDeleteQuestion = (item) => {
    setQuestions((prev) => prev.filter((q) => q.id !== item.id));
  };

  const handleDeleteResult = (item) => {
    setResults((prev) => prev.filter((r) => r.id !== item.id));
  };

  const maxOptions = Math.max(0, ...questions.map((q) => q.options.length));
  const questionColumns = [
    { key: 'title', label: 'Question' },
    ...Array.from({ length: maxOptions }).map((_, index) => ({
      key: `option_${index}`,
      label: `Answer ${String.fromCharCode(65 + index)}`,
      render: (item) => {
        const option = item.options[index];
        if (!option) return '';
        // If option is a string (Poll type), return it directly
        if (typeof option === 'string') return option;
        // If option is an object (other quiz types), return the title
        return option.title || '';
      },
    })),
  ];

  const resultColumns = [
    { key: 'title', label: 'Result Title' },
    { key: 'content', label: 'Content', render: (item) => item.content || '-' },
    ...(isKnowledgeQuiz
      ? [{ key: 'score', label: 'Score', render: (item) => item.score || '-' }]
      : []),
  ];

  return (
    <ReusableModal title="Polls" open={open} handleClose={handleClose}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '80vh',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            flexGrow: 1,
            overflowY: 'auto',
            pr: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {/* Quiz Type Select */}
          <Box sx={{ display: 'grid', gridTemplateColumns: '3fr 1fr' }}>
            <Typography variant="body1" fontWeight={600}>
              Quiz Type 123
            </Typography>
            <UiComponents.CustomSelect
              placeholder='Select Quiz Type'
              options={[
                { label: 'Poll', value: 'POLL' },
                { label: 'Photo Quiz', value: 'PHOTO_QUIZ' },
                { label: 'Personality Quiz', value: 'PERSONALITY_QUIZ' },
                { label: 'Knowledge Quiz', value: 'KNOWLEDGE_QUIZ' },
              ]}
              value={quizType}
              onChange={(e) => {
                const selected = e.target.value;
                setQuizType(selected);
                // Reset options and results when switching quiz type
                formik.setFieldValue('options', []);
                resultFormik.setFieldValue('results', []);
                setResults([]);
              }}
              size="large"
            />
          </Box>

          {/* Questions Accordion */}
          <CustomAccordionPanel
            title="Questions"
            defaultExpanded={false}
            forceExpand={questionPanelOpen}
            onToggle={(open) => setQuestionPanelOpen(open)}
          >
            {!showNewQuestionForm && questions.length === 0 && (
              <Box display="flex" justifyContent="flex-end" mb={2}>
                <UiComponents.CustomButton
                  size="small"
                  variant="outlined"
                  onClick={() => {
                    // Add first answer field automatically
                    if (isPollType) {
                      formik.setFieldValue('options', ['']);
                    } else {
                      formik.setFieldValue('options', [
                        { title: '', image: null, imageAlt: '', score: '' },
                      ]);
                    }
                    setShowNewQuestionForm(true);
                    setQuestionPanelOpen(true);
                  }}
                >
                  Add Question
                </UiComponents.CustomButton>
              </Box>
            )}

            {showNewQuestionForm && (
              <Box
                component="form"
                onSubmit={formik.handleSubmit}
                display="flex"
                flexDirection="column"
                gap={2}
                mb={4}
              >
                <UiComponents.CustomInput
                  placeholder="Enter question title"
                  size="large"
                  name="title"
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}
                />
                
                {isPollType ? (
                  <PollAnswerFields
                    formik={formik}
                    onRemoveOption={handleRemoveOptionField}
                  />
                ) : (
                  <QuizAnswerFields
                    formik={formik}
                    onRemoveOption={handleRemoveOptionField}
                  />
                )}
                <Box display="flex" gap={2} justifyContent="flex-end">
                  <UiComponents.CustomButton
                    variant="text"
                    onClick={handleAddOptionField}
                  >
                    Add Answer
                  </UiComponents.CustomButton>
                  <UiComponents.CustomButton variant="contained" type="submit">
                    Save Question
                  </UiComponents.CustomButton>
                  <UiComponents.CustomButton
                    variant="outlined"
                    onClick={() => {
                      formik.resetForm();
                      setShowNewQuestionForm(false);
                    }}
                  >
                    Cancel
                  </UiComponents.CustomButton>
                </Box>
              </Box>
            )}

            {questions.length > 0 && <TableComponent
              columns={questionColumns}
              data={questions}
              hasCheckbox={false}
              hasPagination={false}
              hasAction={true}
              onDelete={handleDeleteQuestion}
              isEdit={false}
              isDelete={true}
              isMoveable={true}
            />}
          </CustomAccordionPanel>

          {/* Results Accordion */}
          {showResultSection && (
            <CustomAccordionPanel
              title="Results"
              defaultExpanded={false}
              forceExpand={resultPanelOpen}
              onToggle={(open) => setResultPanelOpen(open)}
            >
              {!showNewResultForm && results.length === 0 && (
                <Box display="flex" justifyContent="flex-end" mb={2}>
                  <UiComponents.CustomButton
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      const newResult = {
                        title: '',
                        image: null,
                        imageAlt: '',
                        content: '',
                      };
                      if (isKnowledgeQuiz) {
                        newResult.score = '';
                      }
                      resultFormik.setFieldValue('results', [newResult]);
                      setShowNewResultForm(true);
                      setResultPanelOpen(true);
                    }}
                  >
                    Add Result
                  </UiComponents.CustomButton>
                </Box>
              )}

              {showNewResultForm && (
                <Box
                  component="form"
                  onSubmit={resultFormik.handleSubmit}
                  display="flex"
                  flexDirection="column"
                  gap={2}
                  mb={4}
                >
                  <QuizResultFields
                    formik={resultFormik}
                    onRemoveResult={handleRemoveResultField}
                    showScore={isKnowledgeQuiz}
                  />
                  <Box display="flex" gap={2} justifyContent="flex-end">
                    <UiComponents.CustomButton
                      variant="text"
                      onClick={handleAddResultField}
                    >
                      Add Result Field
                    </UiComponents.CustomButton>
                    <UiComponents.CustomButton variant="contained" type="submit">
                      Save Results
                    </UiComponents.CustomButton>
                    <UiComponents.CustomButton
                      variant="outlined"
                      onClick={() => {
                        resultFormik.resetForm();
                        setShowNewResultForm(false);
                      }}
                    >
                      Cancel
                    </UiComponents.CustomButton>
                  </Box>
                </Box>
              )}

              {results.length > 0 && (
                <TableComponent
                  columns={resultColumns}
                  data={results}
                  hasCheckbox={false}
                  hasPagination={false}
                  hasAction={true}
                  onDelete={handleDeleteResult}
                  isEdit={false}
                  isDelete={true}
                  isMoveable={true}
                />
              )}
            </CustomAccordionPanel>
          )}
        </Box>

        {/* Bottom Buttons */}
        <Box
          sx={{
            display: 'flex',
            gap: 6,
            justifyContent: 'flex-end',
            pt: 4,
            pb: 2,
            borderTop: '1px solid #eee',
            backgroundColor: '#fff',
          }}
        >
          <UiComponents.CustomButton
            variant="contained"
            onClick={() => {
              const payload = {
                quizType: quizType?.value,
                questions,
              };

              if (quizType?.value !== 'POLL' && results.length > 0) {
                payload.results = results;
              }

              onSave?.(payload);
            }}
          >
            Save
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </ReusableModal>
  );
};

PollsPopup.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSave: PropTypes.func,
};

export default PollsPopup;
