const insertDestination = async (req, res) => {
    try {
        const { name, description, image_url } = req.body
        const results = await pool.query(
            'INSERT INTO destinations (name, description, image_url) VALUES ($1, $2, $3) RETURNING *',
            [name, description, image_url]
        )
        res.status(201).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getDestinations = async (req, res) => {
    try {
        const results = await pool.query('SELECT * FROM destinations')
        res.status(200).json(results.rows)
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const getDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const results = await pool.query('SELECT * FROM destinations WHERE id = $1', [id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }

}

const updateDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { name, description, image_url } = req.body
        const results = await pool.query('UPDATE destinations SET name = $1, description = $2, image_url = $3 WHERE id = $4 RETURNING *', [name, description, image_url, id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
}

const deleteDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const results = await pool.query('DELETE FROM destinations WHERE id = $1 RETURNING *', [id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
}
export default {
    insertDestination,
    getDestinations,
    getDestination,
    updateDestination,
    deleteDestination,
};