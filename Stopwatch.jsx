
import React, { useState, useRef } from 'react'
import './Stopwatch.css'

const Stopwatch = () => {

    const [time, setTime] = useState({
        sec: 0,
        min: 0,
        hour: 0
    })

    const timeRef = useRef(null)

    // Start Function
    function handleStart() {

        if (timeRef.current !== null) return

        timeRef.current = setInterval(() => {

            setTime(prev => {

                let sec = prev.sec + 1
                let min = prev.min
                let hour = prev.hour

                if (sec === 60) {
                    sec = 0
                    min++
                }

                if (min === 60) {
                    min = 0
                    hour++
                }

                return { sec, min, hour }

            })

        }, 1000)
    }

    // Stop Function
    function handleStop() {
        clearInterval(timeRef.current)
        timeRef.current = null
    }

    // Reset Function
    function handleReset() {

        clearInterval(timeRef.current)
        timeRef.current = null

        setTime({
            sec: 0,
            min: 0,
            hour: 0
        })
    }

    return (
        <div className="stopwatch-page">

            <div className="stopwatch-card">

                <p className="subtitle">TIME TRACKER</p>

                <h1>Stopwatch</h1>

                <div className="timer">

                    <div className="time-box">
                        <span>
                            {String(time.hour).padStart(2, '0')}
                        </span>
                        <small>HOURS</small>
                    </div>

                    <b>:</b>

                    <div className="time-box">
                        <span>
                            {String(time.min).padStart(2, '0')}
                        </span>
                        <small>MINUTES</small>
                    </div>

                    <b>:</b>

                    <div className="time-box">
                        <span>
                            {String(time.sec).padStart(2, '0')}
                        </span>
                        <small>SECONDS</small>
                    </div>

                </div>

                <div className="buttons">

                    <button
                        className="start"
                        onClick={handleStart}
                    >
                        Start
                    </button>

                    <button
                        className="stop"
                        onClick={handleStop}
                    >
                        Stop
                    </button>

                    <button
                        className="reset"
                        onClick={handleReset}
                    >
                        Reset
                    </button>

                </div>

                <p className="footer">
                    MAKE EVERY SECOND COUNT ✦
                </p>

            </div>

        </div>
    )
}

export default Stopwatch
