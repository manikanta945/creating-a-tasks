import './index.css'

import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

class Home extends Component {
  state = {
    listOfTasks: [],
    activeTag: '',
    inputTask: '',
    inputTag: tagsList[0].optionId,
  }

  selectTask = event => {
    this.setState({inputTask: event.target.value})
  }

  selectTag = event => {
    this.setState({inputTag: event.target.value})
  }

  addTaskBtn = each => {
    each.preventDefault()
    const {inputTag, inputTask, listOfTasks} = this.state
    const selectTag = tagsList.find(tag => tag.optionId === inputTag)
    // const newList1 = {inputags: inputTag, inputask: inputTask}
    const newList1 = {
      id: uuidv4(),
      task: inputTask,
      tag: selectTag.displayText,
      tagId: inputTag,
    }
    this.setState(prevs => ({
      listOfTasks: [...prevs.listOfTasks, newList1],
      inputTask: '',
      inputTag: tagsList[0].optionId,
    }))
  }

  tagsBtn = id => {
    this.setState(prevs => ({activeTag: prevs.activeTag === id ? '' : id}))
  }

  render() {
    const {inputTask, inputTag, listOfTasks, activeTag} = this.state
    const filtered =
      activeTag === ''
        ? listOfTasks
        : listOfTasks.filter(each => each.tagId === activeTag)

    return (
      <div className="mainDiv">
        <form className="create-a-task" onSubmit={this.addTaskBtn}>
          <h1 className="h1">Create a task!</h1>
          <label htmlFor="Task">Task</label>
          <br />
          <input
            id="Task"
            value={inputTask}
            type="textbox"
            className="textbox"
            placeholder="Enter the task here"
            onChange={this.selectTask}
          />
          <br />
          <br />
          <label htmlFor="Tag">Tags</label>
          <br />
          <select
            id="Tag"
            className="select"
            onChange={this.selectTag}
            value={inputTag}
          >
            {tagsList.map(each => (
              <option key={each.optionId} value={each.optionId}>
                {each.displayText}
              </option>
            ))}
          </select>
          <br />
          <br />
          <button className="btn" type="submit">
            Add Task
          </button>
        </form>
        <div className="tageside">
          <h1 className="h11">Tags</h1>
          <ul className="ul">
            {tagsList.map(each => (
              <li key={each.optionId}>
                <button
                  type="button"
                  className={
                    each.optionId === activeTag ? 'active-btn' : 'btn2'
                  }
                  onClick={() => this.tagsBtn(each.optionId)}
                >
                  {each.displayText}
                </button>
              </li>
            ))}
          </ul>
          <h1 className="h11">Tasks</h1>
          {filtered.length === 0 ? (
            <div>
              <p>No Tasks Added Yet</p>
            </div>
          ) : (
            <ul>
              {filtered.map(each => (
                <li className="taskDiv" key={each.id}>
                  <p className="p">{each.task}</p>
                  <p className="btn3">{each.tag}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default Home
