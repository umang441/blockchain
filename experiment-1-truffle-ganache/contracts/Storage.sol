// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Storage
 * @dev Simple contract to store and retrieve a value.
 */
contract Storage {
    uint256 private number;

    /**
     * @dev Store value in variable
     * @param _number value to store
     */
    function store(uint256 _number) public {
        number = _number;
    }

    /**
     * @dev Return value 
     * @return value of 'number'
     */
    function retrieve() public view returns (uint256){
        return number;
    }
}
