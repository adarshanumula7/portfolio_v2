function RoleCard(prop) {
    return (
        <div id="role" className="d-flex row-1">
            <image href="{prop.imgSrc}"></image>
            <div>
                <h4>{prop.roleName}</h4>
                <p>{prop.description}</p>
            </div>
        </div>
    )

}

export default RoleCard;