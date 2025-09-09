const UserRolesEnum={
    ADMIN:"admin",
    PROJECT_ADMIN:"project_admin",
    MEMEBER:"member"
}

const TaskStatusEnum={
    TODO:"todo",
    IN_PROGRESS:"in_progress",
    DONE:"done"
}

const arr_UserRolesEnum=Object.values(UserRolesEnum)
const arr_TaskStatusEnum=Object.values(TaskStatusEnum)


export {UserRolesEnum,TaskStatusEnum,arr_TaskStatusEnum,arr_UserRolesEnum}
