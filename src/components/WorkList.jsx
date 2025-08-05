import { useSelector, useDispatch } from 'react-redux';
import { removeWork, editWork } from '../redux/actionCreators';

const WorkList = () => {
  const { workList, workForm } = useSelector(state => state);
  const dispatch = useDispatch();
  
  const handleEdit = id => {
    dispatch(editWork(id));
  };
  
  const handleRemove = id => {
    if (workForm.isEditing && workForm.id === id) {
      if (window.confirm('Вы редактируете эту запись. Удалить её?')) {
        dispatch(removeWork(id));
      }
    } else {
      dispatch(removeWork(id));
    }
  };

  return (
    <ul>
      {workList.map(item => (
        <li key={item.id}>
          {item.name} {item.price}
          <button onClick={() => handleEdit(item.id)}>&#9998;</button>
          <button onClick={() => handleRemove(item.id)}>✕</button>
        </li>
      ))}
    </ul>
  );
}

export default WorkList;