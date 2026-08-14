pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract PerpetualEngine is Ownable, ReentrancyGuard {
    struct Position {
        uint256 size;
        uint256 entryPrice;
        uint256 margin;
        uint256 lastFundingTime;
        bool isLong;
    }

    struct Order {
        address trader;
        uint256 price;
        uint256 size;
        bool isLong;
        uint256 timestamp;
    }

    mapping(address => Position) public positions;
    Order[] public orderBook;
    
    uint256 public nextOrderId;
    uint256 public totalVolume;
    
    event PositionOpened(address indexed trader, uint256 size, uint256 price, bool isLong);
    event PositionClosed(address indexed trader, uint256 pnl);
    event FundingPaid(address indexed trader, uint256 amount);
    
    constructor() Ownable(msg.sender) {}
    
    function openPosition(
        uint256 _size,
        uint256 _price,
        bool _isLong
    ) external nonReentrant returns (uint256) {
        require(_size > 0, "Size must be > 0");
        require(_price > 0, "Price must be > 0");
        
        Position storage pos = positions[msg.sender];
        require(pos.size == 0, "Position already open");
        
        pos.size = _size;
        pos.entryPrice = _price;
        pos.isLong = _isLong;
        pos.lastFundingTime = block.timestamp;
        
        uint256 orderId = nextOrderId++;
        orderBook.push(Order(msg.sender, _price, _size, _isLong, block.timestamp));
        totalVolume += _size;
        
        emit PositionOpened(msg.sender, _size, _price, _isLong);
        return orderId;
    }
    
    function closePosition() external nonReentrant returns (uint256 pnl) {
        Position storage pos = positions[msg.sender];
        require(pos.size > 0, "No open position");
        
        pnl = 0; // Simplified PnL calculation
        delete positions[msg.sender];
        
        emit PositionClosed(msg.sender, pnl);
        return pnl;
    }
    
    function payFunding() external {
        Position storage pos = positions[msg.sender];
        require(pos.size > 0, "No open position");
        
        uint256 timeSinceLast = block.timestamp - pos.lastFundingTime;
        if (timeSinceLast >= 1 hours) {
            uint256 fundingRate = 0.01e18; // 1% per hour
            uint256 fundingAmount = (pos.size * fundingRate * timeSinceLast) / 1 hours;
            pos.lastFundingTime = block.timestamp;
            
            emit FundingPaid(msg.sender, fundingAmount);
        }
    }
}
