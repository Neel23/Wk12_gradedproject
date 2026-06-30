import { useState } from 'react';
import { Card, Row, Col, Badge, Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaUser, FaClock, FaPencilAlt } from 'react-icons/fa';
import { voteQuestion, updateQuestion } from '../../reducers/questionSlice';
import { formatDate } from '../../utils/timeFormat';
import VoteButtons from '../Shared/VoteButtons';
import BookmarkButton from '../Shared/BookmarkButton';
import './QuestionContent.css';

const QuestionContent = ({ question }) => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.user.userInfo);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editTags, setEditTags] = useState('');

  const isAuthor = userInfo?.userId === question.author?._id?.toString();
  const wasEdited = new Date(question.updatedAt) > new Date(question.createdAt);

  const handleEditClick = () => {
    setEditTitle(question.title);
    setEditDescription(question.description);
    setEditTags(question.tags?.map((t) => t.name || t).join(', ') || '');
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!editTitle.trim() || !editDescription.trim()) {
      alert('Title and description cannot be empty');
      return;
    }
    try {
      await dispatch(
        updateQuestion({
          id: question._id,
          title: editTitle.trim(),
          description: editDescription.trim(),
          tags: editTags,
        }),
      ).unwrap();
      setIsEditing(false);
    } catch (error) {
      alert(`Failed to save: ${error}`);
    }
  };

  return (
    <>
      {/* Question Header */}
      <Card className="mb-4 qcontent-header-card">
        <Card.Body className="p-3 p-sm-4">
          <Card.Title as="h2" className="mb-3 qcontent-title">
            {question.title}
          </Card.Title>
          <div className="d-flex flex-wrap align-items-center gap-3 gap-sm-4 qcontent-meta">
            <span className="d-flex align-items-center gap-2">
              <FaClock />
              Asked {formatDate(question.createdAt)}
            </span>
            {wasEdited && (
              <span className="text-muted small">(edited)</span>
            )}
            <BookmarkButton question={question} />
          </div>
        </Card.Body>
      </Card>

      {/* Question Content */}
      <Card className="mb-4 qcontent-body-card">
        <Card.Body className="p-3 p-sm-4">
          <Row>
            {/* Voting Controls */}
            <Col xs="auto" className="d-flex flex-column align-items-center pe-3 pe-sm-4">
              <VoteButtons
                voteCount={question.voteCount}
                authorId={question.author?._id}
                onVote={(voteType) => dispatch(voteQuestion({ question, voteType }))}
                variant="outline-secondary"
                upClassName="mb-2 qcontent-vote-btn"
                downClassName="mt-2 qcontent-vote-btn"
                countClassName="qcontent-vote-count"
                upIconClassName="qcontent-icon-up"
                downIconClassName="qcontent-icon-down"
                itemType="question"
              />
            </Col>

            {/* Main Content */}
            <Col>
              {isEditing ? (
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Tags (comma-separated)</Form.Label>
                    <Form.Control
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                    />
                  </Form.Group>
                  <div className="d-flex gap-2">
                    <Button variant="primary" size="sm" onClick={handleSave}>
                      Save
                    </Button>
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              ) : (
                <>
                  <div className="mb-4 qcontent-description">
                    {question.description}
                  </div>

                  <div className="mb-4">
                    {question.tags?.map((tag) => (
                      <Badge key={tag._id} className="me-2 mb-2 qcontent-tag-badge">
                        {tag.name}
                      </Badge>
                    ))}
                  </div>

                  <div className="d-flex align-items-center gap-2 qcontent-author-row">
                    <FaUser className="qcontent-icon-sm" />
                    <span>Posted by </span>
                    <strong className="qcontent-author-name">
                      {question.author?.name}
                    </strong>
                    {isAuthor && (
                      <button
                        className="btn btn-link p-0 ms-2 text-secondary"
                        onClick={handleEditClick}
                        title="Edit question"
                        aria-label="Edit question"
                      >
                        <FaPencilAlt size={13} />
                      </button>
                    )}
                  </div>
                </>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </>
  );
};

export default QuestionContent;
