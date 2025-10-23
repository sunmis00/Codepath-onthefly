const insertTripDestination = async (req, res) => {
    try {
        const { trip_id, destination_id } = req.body
        const results = await pool.query('INSERT INTO trip_destinations (trip_id, destination_id) VALUES ($1, $2) RETURNING *', [trip_id, destination_id])
        res.status(201).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }   
};

const getTripDestinations = async (req, res) => {
    try {
        const results = await pool.query('SELECT * FROM trip_destinations')
        res.status(200).json(results.rows)
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
};

const getTripDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const results = await pool.query('SELECT * FROM trip_destinations WHERE id = $1', [id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
};

const updateTripDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { trip_id, destination_id } = req.body
        const results = await pool.query('UPDATE trip_destinations SET trip_id = $1, destination_id = $2 WHERE id = $3 RETURNING *', [trip_id, destination_id, id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
};

const deleteTripDestination = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const results = await pool.query('DELETE FROM trip_destinations WHERE id = $1 RETURNING *', [id])
        res.status(200).json(results.rows[0])
    }
    catch (error) {
        res.status(409).json( { error: error.message } )
    }
};
export default {
  insertTripDestination,
  getTripDestinations,
  getTripDestination,
  updateTripDestination,
  deleteTripDestination,
};