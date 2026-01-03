import { Question } from './types';

export const RAW_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is true about a client-server network?",
    isMultiSelect: false,
    options: [
      { id: "1a", text: "Each device can act as both client and server.", isCorrect: false },
      { id: "1b", text: "It is ideal for simple file sharing in very small offices.", isCorrect: false },
      { id: "1c", text: "It centralizes administration and security.", isCorrect: true },
      { id: "1d", text: "It uses a flat network model without dedicated servers.", isCorrect: false }
    ]
  },
  {
    id: 2,
    text: "What feature of SSH makes it more secure than Telnet for a device management connection?",
    isMultiSelect: false,
    options: [
      { id: "2a", text: "It sends data in plain text.", isCorrect: false },
      { id: "2b", text: "It utilizes a username and password for authentication.", isCorrect: false },
      { id: "2c", text: "It provides stronger authentication and encrypted data transmission.", isCorrect: true },
      { id: "2d", text: "It has a faster connection establishment process.", isCorrect: false }
    ]
  },
  {
    id: 3,
    text: "What type of attack may involve the use of tools such as nslookup and fping?",
    isMultiSelect: false,
    options: [
      { id: "3a", text: "Social engineering attack", isCorrect: false },
      { id: "3b", text: "Virus attack", isCorrect: false },
      { id: "3c", text: "Reconnaissance attack", isCorrect: true },
      { id: "3d", text: "DoS attack", isCorrect: false }
    ]
  },
  {
    id: 4,
    text: "Convert AD hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "4a", text: "165", isCorrect: false },
      { id: "4b", text: "173", isCorrect: true },
      { id: "4c", text: "183", isCorrect: false },
      { id: "4d", text: "195", isCorrect: false }
    ]
  },
  {
    id: 5,
    text: "Convert B9 hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "5a", text: "175", isCorrect: false },
      { id: "5b", text: "180", isCorrect: false },
      { id: "5c", text: "185", isCorrect: true },
      { id: "5d", text: "190", isCorrect: false }
    ]
  },
  {
    id: 6,
    text: "Which device is responsible for selecting the best path for data across a network?",
    isMultiSelect: false,
    options: [
      { id: "6a", text: "Switch", isCorrect: false },
      { id: "6b", text: "Hub", isCorrect: false },
      { id: "6c", text: "Router", isCorrect: true },
      { id: "6d", text: "Access Point", isCorrect: false }
    ]
  },
  {
    id: 7,
    text: "Which type of network would connect a smartphone to a laptop using Bluetooth?",
    isMultiSelect: false,
    options: [
      { id: "7a", text: "LAN", isCorrect: false },
      { id: "7b", text: "WAN", isCorrect: false },
      { id: "7c", text: "PAN", isCorrect: true },
      { id: "7d", text: "MAN", isCorrect: false }
    ]
  },
  {
    id: 8,
    text: "Which field in an IPv6 GUA is used for subnetting?",
    isMultiSelect: false,
    options: [
      { id: "8a", text: "Global Routing Prefix", isCorrect: false },
      { id: "8b", text: "Subnet ID", isCorrect: true },
      { id: "8c", text: "Interface ID", isCorrect: false },
      { id: "8d", text: "Network ID", isCorrect: false }
    ]
  },
  {
    id: 9,
    text: "Which of the following is a benefit of fiber-optic cabling over copper cabling?",
    isMultiSelect: false,
    options: [
      { id: "9a", text: "It is cheaper to install.", isCorrect: false },
      { id: "9b", text: "It is immune to EMI and has higher bandwidth.", isCorrect: true },
      { id: "9c", text: "It is easier to terminate.", isCorrect: false },
      { id: "9d", text: "It can carry power (PoE).", isCorrect: false }
    ]
  },
  {
    id: 10,
    text: "Which statement describes a characteristic of the frame header fields of the data link layer?",
    isMultiSelect: false,
    options: [
      { id: "10a", text: "They vary depending on the technology.", isCorrect: true },
      { id: "10b", text: "They are all standardized by the IEEE.", isCorrect: false },
      { id: "10c", text: "They contain logical IP addresses.", isCorrect: false },
      { id: "10d", text: "They are identical for Ethernet and Wi-Fi.", isCorrect: false }
    ]
  },
  {
    id: 11,
    text: "Which two fields or features does Ethernet examine to determine if a received frame is passed to the data link layer or discarded by the NIC? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "11a", text: "Source MAC address", isCorrect: false },
      { id: "11b", text: "Frame Check Sequence (FCS)", isCorrect: true },
      { id: "11c", text: "Destination MAC address", isCorrect: true },
      { id: "11d", text: "Type/Length field", isCorrect: false },
      { id: "11e", text: "Preamble", isCorrect: false }
    ]
  },
  {
    id: 12,
    text: "What is one advantage that the IPv6 simplified header offers over IPv4?",
    isMultiSelect: false,
    options: [
      { id: "12a", text: "Smaller header size", isCorrect: false },
      { id: "12b", text: "More fields for options", isCorrect: false },
      { id: "12c", text: "Faster packet processing by routers", isCorrect: true },
      { id: "12d", text: "Built-in encryption", isCorrect: false }
    ]
  },
  {
    id: 13,
    text: "What property of ARP allows MAC addresses of frequently used servers to be fixed in the ARP table?",
    isMultiSelect: false,
    options: [
      { id: "13a", text: "Dynamic ARP", isCorrect: false },
      { id: "13b", text: "ARP broadcast", isCorrect: false },
      { id: "13c", text: "Static ARP entry", isCorrect: true },
      { id: "13d", text: "ARP poisoning", isCorrect: false }
    ]
  },
  {
    id: 14,
    text: "What statement describes the function of the Address Resolution Protocol?",
    isMultiSelect: false,
    options: [
      { id: "14a", text: "It maps IPv4 addresses to MAC addresses.", isCorrect: true },
      { id: "14b", text: "It maps domain names to IP addresses.", isCorrect: false },
      { id: "14c", text: "It maps IPv6 addresses to MAC addresses.", isCorrect: false },
      { id: "14d", text: "It maps MAC addresses to IP addresses.", isCorrect: false }
    ]
  },
  {
    id: 15,
    text: "What message is sent by a host to check the uniqueness of an IPv6 address before using that address?",
    isMultiSelect: false,
    options: [
      { id: "15a", text: "ARP Request", isCorrect: false },
      { id: "15b", text: "Neighbor Advertisement (NA)", isCorrect: false },
      { id: "15c", text: "Neighbor Solicitation (NS)", isCorrect: false },
      { id: "15d", text: "Duplicate Address Detection (DAD) / Neighbor Solicitation to the solicited-node address", isCorrect: true }
    ]
  },
  {
    id: 16,
    text: "Convert 245 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "16a", text: "E5", isCorrect: false },
      { id: "16b", text: "F5", isCorrect: true },
      { id: "16c", text: "D5", isCorrect: false },
      { id: "16d", text: "C5", isCorrect: false }
    ]
  },
  {
    id: 17,
    text: "Convert C5 hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "17a", text: "187", isCorrect: false },
      { id: "17b", text: "197", isCorrect: true },
      { id: "17c", text: "207", isCorrect: false },
      { id: "17d", text: "217", isCorrect: false }
    ]
  },
  {
    id: 18,
    text: "Given a /32 Global Routing Prefix and a /64 prefix, how many bits are allocated for the Subnet ID?",
    isMultiSelect: false,
    options: [
      { id: "18a", text: "16 bits", isCorrect: false },
      { id: "18b", text: "32 bits", isCorrect: true },
      { id: "18c", text: "48 bits", isCorrect: false },
      { id: "18d", text: "64 bits", isCorrect: false }
    ]
  },
  {
    id: 19,
    text: "Which switching method has the lowest level of latency?",
    isMultiSelect: false,
    options: [
      { id: "19a", text: "Store-and-forward", isCorrect: false },
      { id: "19b", text: "Fast-forward cut-through", isCorrect: true },
      { id: "19c", text: "Fragment-free cut-through", isCorrect: false },
      { id: "19d", text: "Adaptive switching", isCorrect: false }
    ]
  },
  {
    id: 20,
    text: "What is the name of the process when multiple applications can use the network at the same time?",
    isMultiSelect: false,
    options: [
      { id: "20a", text: "Encapsulation", isCorrect: false },
      { id: "20b", text: "Multiplexing", isCorrect: true },
      { id: "20c", text: "Segmentation", isCorrect: false },
      { id: "20d", text: "Flow control", isCorrect: false }
    ]
  },
  {
    id: 21,
    text: "What is the purpose of a small company using a protocol analyzer utility when planning a network upgrade?",
    isMultiSelect: false,
    options: [
      { id: "21a", text: "To configure new devices", isCorrect: false },
      { id: "21b", text: "To monitor and analyze network traffic patterns", isCorrect: true },
      { id: "21c", text: "To install security patches", isCorrect: false },
      { id: "21d", text: "To set up user accounts", isCorrect: false }
    ]
  },
  {
    id: 22,
    text: "Convert 181 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "22a", text: "A5", isCorrect: false },
      { id: "22b", text: "B5", isCorrect: true },
      { id: "22c", text: "C5", isCorrect: false },
      { id: "22d", text: "D5", isCorrect: false }
    ]
  },
  {
    id: 23,
    text: "What is the primary benefit of a peer-to-peer network for small environments?",
    isMultiSelect: false,
    options: [
      { id: "23a", text: "High security and centralized management", isCorrect: false },
      { id: "23b", text: "Ease of setup and lower cost", isCorrect: true },
      { id: "23c", text: "High performance for many users", isCorrect: false },
      { id: "23d", text: "Dedicated server resources", isCorrect: false }
    ]
  },
  {
    id: 24,
    text: "What is the recommended prefix length for most IPv6 subnets?",
    isMultiSelect: false,
    options: [
      { id: "24a", text: "/48", isCorrect: false },
      { id: "24b", text: "/56", isCorrect: false },
      { id: "24c", text: "/64", isCorrect: true },
      { id: "24d", text: "/128", isCorrect: false }
    ]
  },
  {
    id: 25,
    text: "Which OSI layer is responsible for flow control and windowing?",
    isMultiSelect: false,
    options: [
      { id: "25a", text: "Network Layer", isCorrect: false },
      { id: "25b", text: "Transport Layer", isCorrect: true },
      { id: "25c", text: "Data Link Layer", isCorrect: false },
      { id: "25d", text: "Session Layer", isCorrect: false }
    ]
  },
  {
    id: 26,
    text: "Which TCP/IP model layer combines the OSI Data Link and Physical layers?",
    isMultiSelect: false,
    options: [
      { id: "26a", text: "Application Layer", isCorrect: false },
      { id: "26b", text: "Transport Layer", isCorrect: false },
      { id: "26c", text: "Internet Layer", isCorrect: false },
      { id: "26d", text: "Network Access Layer", isCorrect: true }
    ]
  },
  {
    id: 27,
    text: "Which topology displays networking device layer IP addresses?",
    isMultiSelect: false,
    options: [
      { id: "27a", text: "Physical topology", isCorrect: false },
      { id: "27b", text: "Logical topology", isCorrect: true },
      { id: "27c", text: "Star topology", isCorrect: false },
      { id: "27d", text: "Bus topology", isCorrect: false }
    ]
  },
  {
    id: 28,
    text: "Given the binary address 11101100.00010001.00001100.00001010 what is the dotted decimal equivalent?",
    isMultiSelect: false,
    options: [
      { id: "28a", text: "236.17.12.10", isCorrect: true },
      { id: "28b", text: "236.18.12.10", isCorrect: false },
      { id: "28c", text: "237.17.12.10", isCorrect: false },
      { id: "28d", text: "236.17.13.10", isCorrect: false }
    ]
  },
  {
    id: 29,
    text: "Which symbol indicates receipt of an ICMP echo reply when using the ping command on a router?",
    isMultiSelect: false,
    options: [
      { id: "29a", text: "U", isCorrect: false },
      { id: "29b", text: ".", isCorrect: false },
      { id: "29c", text: "!", isCorrect: true },
      { id: "29d", text: "C", isCorrect: false }
    ]
  },
  {
    id: 30,
    text: "Which protocol provides feedback from the destination host to the source host about errors in packet delivery?",
    isMultiSelect: false,
    options: [
      { id: "30a", text: "TCP", isCorrect: false },
      { id: "30b", text: "ARP", isCorrect: false },
      { id: "30c", text: "ICMP", isCorrect: true },
      { id: "30d", text: "UDP", isCorrect: false }
    ]
  },
  {
    id: 31,
    text: "Which phrase describes an FTP daemon?",
    isMultiSelect: false,
    options: [
      { id: "31a", text: "A client application for file transfer", isCorrect: false },
      { id: "31b", text: "A security protocol for FTP", isCorrect: false },
      { id: "31c", text: "A server program that waits for FTP requests", isCorrect: true },
      { id: "31d", text: "A type of FTP command", isCorrect: false }
    ]
  },
  {
    id: 32,
    text: "What kind of threat is described when a threat actor sends a virus that can reformat a hard drive?",
    isMultiSelect: false,
    options: [
      { id: "32a", text: "Information theft", isCorrect: false },
      { id: "32b", text: "Data loss", isCorrect: true },
      { id: "32c", text: "Identity theft", isCorrect: false },
      { id: "32d", text: "DoS", isCorrect: false }
    ]
  },
  {
    id: 33,
    text: "Which term describes the data unit at the Transport layer?",
    isMultiSelect: false,
    options: [
      { id: "33a", text: "Frame", isCorrect: false },
      { id: "33b", text: "Packet", isCorrect: false },
      { id: "33c", text: "Segment", isCorrect: true },
      { id: "33d", text: "Bit", isCorrect: false }
    ]
  },
  {
    id: 34,
    text: "Which procedure is used to reduce the effect of crosstalk in copper cables?",
    isMultiSelect: false,
    options: [
      { id: "34a", text: "Using shielded cable", isCorrect: false },
      { id: "34b", text: "Twisting wire pairs", isCorrect: true },
      { id: "34c", text: "Wrapping cables in plastic", isCorrect: false },
      { id: "34d", text: "Using a thinner cable", isCorrect: false }
    ]
  },
  {
    id: 35,
    text: "What is the responsibility of the MAC sublayer?",
    isMultiSelect: false,
    options: [
      { id: "35a", text: "Logical addressing", isCorrect: false },
      { id: "35b", text: "Path determination", isCorrect: false },
      { id: "35c", text: "Access to the media and physical addressing", isCorrect: true },
      { id: "35d", text: "Error detection and recovery", isCorrect: false }
    ]
  },
  {
    id: 36,
    text: "What is the network address for 3.254.127.225/25?",
    isMultiSelect: false,
    options: [
      { id: "36a", text: "3.254.127.192", isCorrect: true },
      { id: "36b", text: "3.254.127.0", isCorrect: false },
      { id: "36c", text: "3.254.127.128", isCorrect: false },
      { id: "36d", text: "3.254.127.224", isCorrect: false }
    ]
  },
  {
    id: 37,
    text: "Ensuring that each segment that the source sends arrives at the destination refers to what?",
    isMultiSelect: false,
    options: [
      { id: "37a", text: "Flow control", isCorrect: false },
      { id: "37b", text: "Reliability", isCorrect: true },
      { id: "37c", text: "Multiplexing", isCorrect: false },
      { id: "37d", text: "Congestion avoidance", isCorrect: false }
    ]
  },
  {
    id: 38,
    text: "Which statement is true about copy running-config startup-config?",
    isMultiSelect: false,
    options: [
      { id: "38a", text: "It erases the current configuration.", isCorrect: false },
      { id: "38b", text: "It saves the current active configuration to be used on the next reboot.", isCorrect: true },
      { id: "38c", text: "It copies a configuration from a TFTP server.", isCorrect: false },
      { id: "38d", text: "It displays the current configuration.", isCorrect: false }
    ]
  },
  {
    id: 39,
    text: "Which advantage does store-and-forward switching have over cut-through switching?",
    isMultiSelect: false,
    options: [
      { id: "39a", text: "Lower latency", isCorrect: false },
      { id: "39b", text: "Higher forwarding speed", isCorrect: false },
      { id: "39c", text: "Better error checking", isCorrect: true },
      { id: "39d", text: "No buffering required", isCorrect: false }
    ]
  },
  {
    id: 40,
    text: "Convert 01010000.01001000.10111111.11011101 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "40a", text: "80.72.191.221", isCorrect: true },
      { id: "40b", text: "80.72.190.221", isCorrect: false },
      { id: "40c", text: "80.73.191.221", isCorrect: false },
      { id: "40d", text: "81.72.191.221", isCorrect: false }
    ]
  },
  {
    id: 41,
    text: "Convert 01111010.10100001.10010001.00011001 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "41a", text: "122.161.145.25", isCorrect: true },
      { id: "41b", text: "122.160.145.25", isCorrect: false },
      { id: "41c", text: "123.161.145.25", isCorrect: false },
      { id: "41d", text: "122.161.144.25", isCorrect: false }
    ]
  },
  {
    id: 42,
    text: "Convert 00001010.01100100.00010101.00000001 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "42a", text: "10.100.21.1", isCorrect: true },
      { id: "42b", text: "10.101.21.1", isCorrect: false },
      { id: "42c", text: "10.100.22.1", isCorrect: false },
      { id: "42d", text: "11.100.21.1", isCorrect: false }
    ]
  },
  {
    id: 43,
    text: "Convert 00001111.10001101.00101110.10100110 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "43a", text: "15.141.46.166", isCorrect: true },
      { id: "43b", text: "15.142.46.166", isCorrect: false },
      { id: "43c", text: "16.141.46.166", isCorrect: false },
      { id: "43d", text: "15.141.45.166", isCorrect: false }
    ]
  },
  {
    id: 44,
    text: "Convert 11111111.01111100.00001000.11111001 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "44a", text: "255.124.8.249", isCorrect: true },
      { id: "44b", text: "255.125.8.249", isCorrect: false },
      { id: "44c", text: "255.124.9.249", isCorrect: false },
      { id: "44d", text: "254.124.8.249", isCorrect: false }
    ]
  },
  {
    id: 45,
    text: "Convert 00100011.01000011.10011011.00100101 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "45a", text: "35.67.155.37", isCorrect: true },
      { id: "45b", text: "35.68.155.37", isCorrect: false },
      { id: "45c", text: "36.67.155.37", isCorrect: false },
      { id: "45d", text: "35.67.154.37", isCorrect: false }
    ]
  },
  {
    id: 46,
    text: "Convert 10110100.01110001.10001101.00101000 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "46a", text: "180.113.141.40", isCorrect: true },
      { id: "46b", text: "180.114.141.40", isCorrect: false },
      { id: "46c", text: "181.113.141.40", isCorrect: false },
      { id: "46d", text: "180.113.140.40", isCorrect: false }
    ]
  },
  {
    id: 47,
    text: "Convert 10001010.11011011.01100100.11101011 binary IPv4 address to decimal format",
    isMultiSelect: false,
    options: [
      { id: "47a", text: "138.219.100.235", isCorrect: true },
      { id: "47b", text: "138.220.100.235", isCorrect: false },
      { id: "47c", text: "139.219.100.235", isCorrect: false },
      { id: "47d", text: "138.219.101.235", isCorrect: false }
    ]
  },
  {
    id: 48,
    text: "Convert 138.178.25.112 IPv4 address to binary format",
    isMultiSelect: false,
    options: [
      { id: "48a", text: "10001010.10110010.00011001.01110000", isCorrect: true },
      { id: "48b", text: "10001010.10110010.00011001.01101111", isCorrect: false },
      { id: "48c", text: "10001010.10110011.00011001.01110000", isCorrect: false },
      { id: "48d", text: "10001011.10110010.00011001.01110000", isCorrect: false }
    ]
  },
  {
    id: 49,
    text: "Convert 125.176.130.133 IPv4 address to binary format",
    isMultiSelect: false,
    options: [
      { id: "49a", text: "01111101.10110000.10000010.10000101", isCorrect: true },
      { id: "49b", text: "01111101.10110000.10000010.10000110", isCorrect: false },
      { id: "49c", text: "01111101.10110001.10000010.10000101", isCorrect: false },
      { id: "49d", text: "01111110.10110000.10000010.10000101", isCorrect: false }
    ]
  },
  {
    id: 50,
    text: "Convert 0xC9 hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "50a", text: "199", isCorrect: false },
      { id: "50b", text: "201", isCorrect: true },
      { id: "50c", text: "203", isCorrect: false },
      { id: "50d", text: "205", isCorrect: false }
    ]
  },
  {
    id: 51,
    text: "Convert 3B hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "51a", text: "57", isCorrect: false },
      { id: "51b", text: "59", isCorrect: true },
      { id: "51c", text: "61", isCorrect: false },
      { id: "51d", text: "63", isCorrect: false }
    ]
  },
  {
    id: 52,
    text: "Convert D3 hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "52a", text: "209", isCorrect: false },
      { id: "52b", text: "211", isCorrect: true },
      { id: "52c", text: "213", isCorrect: false },
      { id: "52d", text: "215", isCorrect: false }
    ]
  },
  {
    id: 53,
    text: "Convert E4 hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "53a", text: "226", isCorrect: false },
      { id: "53b", text: "228", isCorrect: true },
      { id: "53c", text: "230", isCorrect: false },
      { id: "53d", text: "232", isCorrect: false }
    ]
  },
  {
    id: 54,
    text: "Convert 2A hexadecimal to decimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "54a", text: "40", isCorrect: false },
      { id: "54b", text: "42", isCorrect: true },
      { id: "54c", text: "44", isCorrect: false },
      { id: "54d", text: "46", isCorrect: false }
    ]
  },
  {
    id: 55,
    text: "Convert 77 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "55a", text: "4B", isCorrect: false },
      { id: "55b", text: "4D", isCorrect: true },
      { id: "55c", text: "4F", isCorrect: false },
      { id: "55d", text: "51", isCorrect: false }
    ]
  },
  {
    id: 56,
    text: "Convert 109 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "56a", text: "6B", isCorrect: false },
      { id: "56b", text: "6D", isCorrect: true },
      { id: "56c", text: "6F", isCorrect: false },
      { id: "56d", text: "71", isCorrect: false }
    ]
  },
  {
    id: 57,
    text: "Convert 165 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "57a", text: "A4", isCorrect: false },
      { id: "57b", text: "A5", isCorrect: true },
      { id: "57c", text: "A6", isCorrect: false },
      { id: "57d", text: "A7", isCorrect: false }
    ]
  },
  {
    id: 58,
    text: "Convert 167 decimal to hexadecimal equivalent",
    isMultiSelect: false,
    options: [
      { id: "58a", text: "A6", isCorrect: false },
      { id: "58b", text: "A7", isCorrect: true },
      { id: "58c", text: "A8", isCorrect: false },
      { id: "58d", text: "A9", isCorrect: false }
    ]
  },
  {
    id: 59,
    text: "Choose the binary equivalent for the address 192.168.10.10",
    isMultiSelect: false,
    options: [
      { id: "59a", text: "11000000.10101000.00001010.00001010", isCorrect: true },
      { id: "59b", text: "11000000.10101000.00001010.00001011", isCorrect: false },
      { id: "59c", text: "11000000.10101001.00001010.00001010", isCorrect: false },
      { id: "59d", text: "11000001.10101000.00001010.00001010", isCorrect: false }
    ]
  },
  {
    id: 60,
    text: "How to convert 0000:0000:0000:0000:0000:0000:0000:0001 IPv6 address into short form?",
    isMultiSelect: false,
    options: [
      { id: "60a", text: "::1", isCorrect: true },
      { id: "60b", text: "0:0:0:0:0:0:0:1", isCorrect: false },
      { id: "60c", text: "::0001", isCorrect: false },
      { id: "60d", text: "It cannot be shortened.", isCorrect: false }
    ]
  },
  {
    id: 61,
    text: "What process is used to place one message inside another message for transfer from the source to the destination?",
    isMultiSelect: false,
    options: [
      { id: "61a", text: "Encoding", isCorrect: false },
      { id: "61b", text: "Decapsulation", isCorrect: false },
      { id: "61c", text: "Encapsulation", isCorrect: true },
      { id: "61d", text: "Segmentation", isCorrect: false }
    ]
  },
  {
    id: 62,
    text: "Which is an advantage of shielded twisted-pair (STP) over unshielded twisted-pair (UTP)?",
    isMultiSelect: false,
    options: [
      { id: "62a", text: "Lower cost", isCorrect: false },
      { id: "62b", text: "Easier installation", isCorrect: false },
      { id: "62c", text: "Reduced crosstalk and immunity to EMI", isCorrect: true },
      { id: "62d", text: "Thinner and more flexible", isCorrect: false }
    ]
  },
  {
    id: 63,
    text: "Which is a multicast MAC address?",
    isMultiSelect: false,
    options: [
      { id: "63a", text: "01-00-5E-xx-xx-xx", isCorrect: true },
      { id: "63b", text: "FF-FF-FF-FF-FF-FF", isCorrect: false },
      { id: "63c", text: "00-1A-2B-3C-4D-5E", isCorrect: false },
      { id: "63d", text: "02-00-5E-xx-xx-xx", isCorrect: false }
    ]
  },
  {
    id: 64,
    text: "When transporting data from real-time applications, which field in the IPv6 header can be used to inform routers/switches to maintain the same path for packets in the same conversation?",
    isMultiSelect: false,
    options: [
      { id: "64a", text: "Traffic Class", isCorrect: false },
      { id: "64b", text: "Flow Label", isCorrect: true },
      { id: "64c", text: "Next Header", isCorrect: false },
      { id: "64d", text: "Hop Limit", isCorrect: false }
    ]
  },
  {
    id: 65,
    text: "Within a production network, what is the purpose of configuring a switch with a default gateway address?",
    isMultiSelect: false,
    options: [
      { id: "65a", text: "To allow the switch to receive frames from connected devices", isCorrect: false },
      { id: "65b", text: "To allow the switch to forward traffic to remote networks", isCorrect: true },
      { id: "65c", text: "To allow the switch to function as a router", isCorrect: false },
      { id: "65d", text: "To allow the switch to be managed from a remote network", isCorrect: false }
    ]
  },
  {
    id: 66,
    text: "How many bits must be borrowed from the host portion of an address to accommodate a router with ten connected networks?",
    isMultiSelect: false,
    options: [
      { id: "66a", text: "2 bits", isCorrect: false },
      { id: "66b", text: "3 bits", isCorrect: false },
      { id: "66c", text: "4 bits", isCorrect: true },
      { id: "66d", text: "5 bits", isCorrect: false }
    ]
  },
  {
    id: 67,
    text: "How many subnets will be created if you borrow 3 bits from the host portion of an address?",
    isMultiSelect: false,
    options: [
      { id: "67a", text: "6", isCorrect: false },
      { id: "67b", text: "8", isCorrect: true },
      { id: "67c", text: "14", isCorrect: false },
      { id: "67d", text: "16", isCorrect: false }
    ]
  },
  {
    id: 68,
    text: "A user is attempting to access http://www.cisco.com/ without success. Which two configuration values must be set on the host to allow this access? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "68a", text: "IP address", isCorrect: true },
      { id: "68b", text: "Default gateway", isCorrect: false },
      { id: "68c", text: "DNS server address", isCorrect: true },
      { id: "68d", text: "Subnet mask", isCorrect: false },
      { id: "68e", text: "DHCP server address", isCorrect: false }
    ]
  },
  {
    id: 69,
    text: "On a home network, which device is most likely to provide dynamic IP addressing to clients?",
    isMultiSelect: false,
    options: [
      { id: "69a", text: "A dedicated file server", isCorrect: false },
      { id: "69b", text: "A wireless access point", isCorrect: false },
      { id: "69c", text: "A router", isCorrect: true },
      { id: "69d", text: "A switch", isCorrect: false }
    ]
  },
  {
    id: 70,
    text: "Which type of network threat is intended to prevent authorized users from accessing resources?",
    isMultiSelect: false,
    options: [
      { id: "70a", text: "Reconnaissance", isCorrect: false },
      { id: "70b", text: "Denial of Service (DoS)", isCorrect: true },
      { id: "70c", text: "Information theft", isCorrect: false },
      { id: "70d", text: "Identity theft", isCorrect: false }
    ]
  },
  {
    id: 71,
    text: "A user can access a website by IP address but not by domain name. What is the issue?",
    isMultiSelect: false,
    options: [
      { id: "71a", text: "The host IP address is incorrect.", isCorrect: false },
      { id: "71b", text: "The default gateway is down.", isCorrect: false },
      { id: "71c", text: "The DNS server is not reachable or misconfigured.", isCorrect: true },
      { id: "71d", text: "The HTTP protocol is blocked.", isCorrect: false }
    ]
  },
  {
    id: 72,
    text: "Which command can an administrator execute to determine what interface a router will use to reach remote networks?",
    isMultiSelect: false,
    options: [
      { id: "72a", text: "show ip route", isCorrect: true },
      { id: "72b", text: "show interfaces", isCorrect: false },
      { id: "72c", text: "show running-config", isCorrect: false },
      { id: "72d", text: "show mac address-table", isCorrect: false }
    ]
  },
  {
    id: 73,
    text: "What are two functions of end devices on a network? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "73a", text: "They originate the data that flows through the network.", isCorrect: true },
      { id: "73b", text: "They direct data over alternate paths.", isCorrect: false },
      { id: "73c", text: "They filter the flow of data to enhance security.", isCorrect: false },
      { id: "73d", text: "They are the interface between humans and the communication network.", isCorrect: true }
    ]
  },
  {
    id: 74,
    text: "Which feature of a fault-tolerant network ensures minimal interruption when a device fails?",
    isMultiSelect: false,
    options: [
      { id: "74a", text: "Scalability", isCorrect: false },
      { id: "74b", text: "Quality of Service (QoS)", isCorrect: false },
      { id: "74c", text: "Redundancy", isCorrect: true },
      { id: "74d", text: "Encryption", isCorrect: false }
    ]
  },
  {
    id: 75,
    text: "What is the main disadvantage of using coaxial cable for modern LANs?",
    isMultiSelect: false,
    options: [
      { id: "75a", text: "High cost", isCorrect: false },
      { id: "75b", text: "Limited bandwidth and difficulty of installation compared to UTP", isCorrect: true },
      { id: "75c", text: "Susceptibility to EMI", isCorrect: false },
      { id: "75d", text: "Inability to carry data over long distances", isCorrect: false }
    ]
  },
  {
    id: 76,
    text: "The IEEE 802 LAN/MAN data link layer consists of which two sublayers? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "76a", text: "Network Access Control (NAC)", isCorrect: false },
      { id: "76b", text: "Logical Link Control (LLC)", isCorrect: true },
      { id: "76c", text: "Media Access Control (MAC)", isCorrect: true },
      { id: "76d", text: "Internet Protocol Control (IPC)", isCorrect: false }
    ]
  },
  {
    id: 77,
    text: "What is the function of the CRC value found in the FCS field of a frame?",
    isMultiSelect: false,
    options: [
      { id: "77a", text: "To store the source and destination addresses", isCorrect: false },
      { id: "77b", text: "To check the data for errors after transmission", isCorrect: true },
      { id: "77c", text: "To indicate the beginning of the frame", isCorrect: false },
      { id: "77d", text: "To set the priority of the frame", isCorrect: false }
    ]
  },
  {
    id: 78,
    text: "What are two examples of the cut-through switching method? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "78a", text: "Store-and-forward", isCorrect: false },
      { id: "78b", text: "Fast-forward", isCorrect: true },
      { id: "78c", text: "Adaptive switching", isCorrect: false },
      { id: "78d", text: "Fragment-free", isCorrect: true }
    ]
  },
  {
    id: 79,
    text: "What is the auto-MDIX feature on a switch?",
    isMultiSelect: false,
    options: [
      { id: "79a", text: "Automatically configures VLANs", isCorrect: false },
      { id: "79b", text: "Automatically detects and configures the speed and duplex settings", isCorrect: false },
      { id: "79c", text: "Automatically detects the required cable type (straight-through or crossover) and configures the connection", isCorrect: true },
      { id: "79d", text: "Automatically enables PoE", isCorrect: false }
    ]
  },
  {
    id: 80,
    text: "Which term describes a field in the IPv4 packet header used to detect corruption?",
    isMultiSelect: false,
    options: [
      { id: "80a", text: "Time-to-Live (TTL)", isCorrect: false },
      { id: "80b", text: "Header Checksum", isCorrect: true },
      { id: "80c", text: "Differentiated Services (DS)", isCorrect: false }
    ]
  },
  {
    id: 81,
    text: "What is the first usable host address for 158.33.157.80/23?",
    isMultiSelect: false,
    options: [
      { id: "81a", text: "158.33.156.1", isCorrect: false },
      { id: "81b", text: "158.33.157.1", isCorrect: true },
      { id: "81c", text: "158.33.157.0", isCorrect: false },
      { id: "81d", text: "158.33.156.255", isCorrect: false }
    ]
  },
  {
    id: 82,
    text: "What is the next network address for 174.184.244.16/29?",
    isMultiSelect: false,
    options: [
      { id: "82a", text: "174.184.244.24", isCorrect: true },
      { id: "82b", text: "174.184.244.32", isCorrect: false },
      { id: "82c", text: "174.184.244.8", isCorrect: false },
      { id: "82d", text: "174.184.244.0", isCorrect: false }
    ]
  },
  {
    id: 83,
    text: "Flow control helps to avoid what?",
    isMultiSelect: false,
    options: [
      { id: "83a", text: "Data encryption", isCorrect: false },
      { id: "83b", text: "Buffer overflow on the receiving device", isCorrect: true },
      { id: "83c", text: "MAC address table overflow", isCorrect: false },
      { id: "83d", text: "IP address conflicts", isCorrect: false }
    ]
  },
  {
    id: 84,
    text: "How many steps are required to establish a TCP connection?",
    isMultiSelect: false,
    options: [
      { id: "84a", text: "2", isCorrect: false },
      { id: "84b", text: "3", isCorrect: true },
      { id: "84c", text: "4", isCorrect: false },
      { id: "84d", text: "1", isCorrect: false }
    ]
  },
  {
    id: 85,
    text: "What is an advantage of SMB over FTP?",
    isMultiSelect: false,
    options: [
      { id: "85a", text: "SMB is faster.", isCorrect: false },
      { id: "85b", text: "SMB allows clients to view and modify files on a remote server as if they were local.", isCorrect: true },
      { id: "85c", text: "SMB is more secure by default.", isCorrect: false },
      { id: "85d", text: "SMB uses less bandwidth.", isCorrect: false }
    ]
  },
  {
    id: 86,
    text: "Which layer in the TCP/IP model formats, compresses, and encrypts data?",
    isMultiSelect: false,
    options: [
      { id: "86a", text: "Network Access", isCorrect: false },
      { id: "86b", text: "Internet", isCorrect: false },
      { id: "86c", text: "Transport", isCorrect: false },
      { id: "86d", text: "Application", isCorrect: true }
    ]
  },
  {
    id: 87,
    text: "What does the term vulnerability mean?",
    isMultiSelect: false,
    options: [
      { id: "87a", text: "A potential danger to an asset", isCorrect: false },
      { id: "87b", text: "A weakness in a system or its design that could be exploited", isCorrect: true },
      { id: "87c", text: "An attack that damages or destroys data", isCorrect: false },
      { id: "87d", text: "The confirmation of a user's identity", isCorrect: false }
    ]
  },
  {
    id: 88,
    text: "What kind of threat involves stealing scientific research data?",
    isMultiSelect: false,
    options: [
      { id: "88a", text: "Information theft", isCorrect: true },
      { id: "88b", text: "Data loss", isCorrect: false },
      { id: "88c", text: "Identity theft", isCorrect: false },
      { id: "88d", text: "Disruption", isCorrect: false }
    ]
  },
  {
    id: 89,
    text: "A PC has an IP address of 169.254.x.x. Which two conclusions can be drawn? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "89a", text: "The PC is configured with a static IP address.", isCorrect: false },
      { id: "89b", text: "The PC is configured to use DHCP.", isCorrect: false },
      { id: "89c", text: "The PC is using a link-local address.", isCorrect: true },
      { id: "89d", text: "The PC cannot communicate with the DHCP server.", isCorrect: true }
    ]
  },
  {
    id: 90,
    text: "Which statement is true about CDP on a Cisco device?",
    isMultiSelect: false,
    options: [
      { id: "90a", text: "It is a secure, encrypted protocol.", isCorrect: false },
      { id: "90b", text: "It is enabled on all interfaces by default.", isCorrect: true },
      { id: "90c", text: "It operates at the network layer.", isCorrect: false },
      { id: "90d", text: "It can discover non-Cisco devices.", isCorrect: false }
    ]
  },
  {
    id: 91,
    text: "Convert binary 11000000.10101000.00000001.00000001 to decimal format.",
    isMultiSelect: false,
    options: [
      { id: "91a", text: "192.168.1.1", isCorrect: true },
      { id: "91b", text: "192.168.1.0", isCorrect: false },
      { id: "91c", text: "172.16.1.1", isCorrect: false },
      { id: "91d", text: "10.0.0.1", isCorrect: false }
    ]
  },
  {
    id: 92,
    text: "What is the primary role of an access point in a network?",
    isMultiSelect: false,
    options: [
      { id: "92a", text: "To connect wireless devices to a wired network", isCorrect: true },
      { id: "92b", text: "To route traffic between networks", isCorrect: false },
      { id: "92c", text: "To protect the network from intrusions", isCorrect: false },
      { id: "92d", text: "To assign IP addresses dynamically", isCorrect: false }
    ]
  },
  {
    id: 93,
    text: "Which functionality is provided by DHCP?",
    isMultiSelect: false,
    options: [
      { id: "93a", text: "Automatic assignment of IP addresses to hosts", isCorrect: true },
      { id: "93b", text: "Resolution of domain names to IP addresses", isCorrect: false },
      { id: "93c", text: "Encryption of network traffic", isCorrect: false },
      { id: "93d", text: "Determination of the best path for data", isCorrect: false }
    ]
  },
  {
    id: 94,
    text: "Which memory location stores the startup configuration file on a Cisco device?",
    isMultiSelect: false,
    options: [
      { id: "94a", text: "RAM", isCorrect: false },
      { id: "94b", text: "ROM", isCorrect: false },
      { id: "94c", text: "NVRAM", isCorrect: true },
      { id: "94d", text: "Flash", isCorrect: false }
    ]
  },
  {
    id: 95,
    text: "Which PDU exists at the Physical layer?",
    isMultiSelect: false,
    options: [
      { id: "95a", text: "Frame", isCorrect: false },
      { id: "95b", text: "Packet", isCorrect: false },
      { id: "95c", text: "Segment", isCorrect: false },
      { id: "95d", text: "Bits", isCorrect: true }
    ]
  },
  {
    id: 96,
    text: "Which two services are provided by the data link layer? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "96a", text: "Path determination", isCorrect: false },
      { id: "96b", text: "Addressing using IP addresses", isCorrect: false },
      { id: "96c", text: "Error detection", isCorrect: true },
      { id: "96d", text: "Media access control", isCorrect: true }
    ]
  },
  {
    id: 97,
    text: "Which switching method uses the CRC value in a frame?",
    isMultiSelect: false,
    options: [
      { id: "97a", text: "Cut-through", isCorrect: false },
      { id: "97b", text: "Store-and-forward", isCorrect: true },
      { id: "97c", text: "Fast-forward", isCorrect: false },
      { id: "97d", text: "Fragment-free", isCorrect: false }
    ]
  },
  {
    id: 98,
    text: "What information does the loopback test provide?",
    isMultiSelect: false,
    options: [
      { id: "98a", text: "The status of the connection to a remote host", isCorrect: false },
      { id: "98b", text: "The integrity of the TCP/IP stack on the local host", isCorrect: true },
      { id: "98c", text: "The path taken by packets to a destination", isCorrect: false },
      { id: "98d", text: "The MAC address of the default gateway", isCorrect: false }
    ]
  },
  {
    id: 99,
    text: "What property of ARP causes NICs to pass ARP data to the ARP process?",
    isMultiSelect: false,
    options: [
      { id: "99a", text: "The destination MAC address is a broadcast.", isCorrect: false },
      { id: "99b", text: "The destination IP address is a unicast.", isCorrect: false },
      { id: "99c", text: "The Type field in the Ethernet frame is 0x0806.", isCorrect: true },
      { id: "99d", text: "The Preamble indicates an ARP payload.", isCorrect: false }
    ]
  },
  {
    id: 100,
    text: "Which statement describes the treatment of ARP requests on the local link?",
    isMultiSelect: false,
    options: [
      { id: "100a", text: "They are forwarded by routers.", isCorrect: false },
      { id: "100b", text: "They are received and processed by every device on the local network.", isCorrect: true },
      { id: "100c", text: "They are dropped by switches.", isCorrect: false },
      { id: "100d", text: "They are sent only to the intended target host.", isCorrect: false }
    ]
  },
  {
    id: 101,
    text: "What is the effect of the command ip default-gateway on a switch?",
    isMultiSelect: false,
    options: [
      { id: "101a", text: "It allows the switch to route packets.", isCorrect: false },
      { id: "101b", text: "It allows remote management of the switch from a different network.", isCorrect: true },
      { id: "101c", text: "It sets the default VLAN for the switch.", isCorrect: false },
      { id: "101d", text: "It enables DHCP services on the switch.", isCorrect: false }
    ]
  },
  {
    id: 102,
    text: "What is the last usable host address for network 192.168.1.0/24?",
    isMultiSelect: false,
    options: [
      { id: "102a", text: "192.168.1.254", isCorrect: true },
      { id: "102b", text: "192.168.1.255", isCorrect: false },
      { id: "102c", text: "192.168.1.1", isCorrect: false },
      { id: "102d", text: "192.168.1.0", isCorrect: false }
    ]
  },
  {
    id: 103,
    text: "How many usable host IP addresses are available on a /29 network?",
    isMultiSelect: false,
    options: [
      { id: "103a", text: "6", isCorrect: true },
      { id: "103b", text: "8", isCorrect: false },
      { id: "103c", text: "14", isCorrect: false },
      { id: "103d", text: "30", isCorrect: false }
    ]
  },
  {
    id: 104,
    text: "Which two things can be determined using the ping command? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "104a", text: "The path taken by the packets", isCorrect: false },
      { id: "104b", text: "The average time it takes for packets to reach the destination", isCorrect: true },
      { id: "104c", text: "Whether a destination is reachable", isCorrect: true },
      { id: "104d", text: "The MAC address of the destination", isCorrect: false }
    ]
  },
  {
    id: 105,
    text: "What is the main advantage of TCP over UDP?",
    isMultiSelect: false,
    options: [
      { id: "105a", text: "Lower overhead", isCorrect: false },
      { id: "105b", text: "Faster delivery", isCorrect: false },
      { id: "105c", text: "Reliability through acknowledgments and retransmissions", isCorrect: true },
      { id: "105d", text: "Support for multicast", isCorrect: false }
    ]
  },
  {
    id: 106,
    text: "What type of attack corrupts system files after running a malicious executable?",
    isMultiSelect: false,
    options: [
      { id: "106a", text: "Virus", isCorrect: true },
      { id: "106b", text: "Phishing", isCorrect: false },
      { id: "106c", text: "DoS", isCorrect: false },
      { id: "106d", text: "Spyware", isCorrect: false }
    ]
  },
  {
    id: 107,
    text: "What happens if login is configured on a console line but no password is set?",
    isMultiSelect: false,
    options: [
      { id: "107a", text: "Access is denied.", isCorrect: true },
      { id: "107b", text: "Access is granted without a password.", isCorrect: false },
      { id: "107c", text: "The default password \"cisco\" is used.", isCorrect: false },
      { id: "107d", text: "It prompts for a username only.", isCorrect: false }
    ]
  },
  {
    id: 108,
    text: "Which type of communication sends data to a group of hosts simultaneously?",
    isMultiSelect: false,
    options: [
      { id: "108a", text: "Unicast", isCorrect: false },
      { id: "108b", text: "Broadcast", isCorrect: false },
      { id: "108c", text: "Multicast", isCorrect: true },
      { id: "108d", text: "Anycast", isCorrect: false }
    ]
  },
  {
    id: 109,
    text: "Which cable type is most commonly used for Ethernet LANs?",
    isMultiSelect: false,
    options: [
      { id: "109a", text: "Coaxial cable", isCorrect: false },
      { id: "109b", text: "Fiber-optic cable", isCorrect: false },
      { id: "109c", text: "Unshielded Twisted Pair (UTP)", isCorrect: true },
      { id: "109d", text: "Shielded Twisted Pair (STP)", isCorrect: false }
    ]
  },
  {
    id: 110,
    text: "What is contained in the trailer of a data-link frame?",
    isMultiSelect: false,
    options: [
      { id: "110a", text: "Source and destination MAC addresses", isCorrect: false },
      { id: "110b", text: "Error detection information (e.g., FCS)", isCorrect: true },
      { id: "110c", text: "Source and destination IP addresses", isCorrect: false },
      { id: "110d", text: "The data payload", isCorrect: false }
    ]
  },
  {
    id: 111,
    text: "What three items are contained in an Ethernet header and trailer? (Choose three.)",
    isMultiSelect: true,
    options: [
      { id: "111a", text: "Source MAC address", isCorrect: true },
      { id: "111b", text: "Destination MAC address", isCorrect: true },
      { id: "111c", text: "Frame Check Sequence (FCS)", isCorrect: true },
      { id: "111d", text: "TTL value", isCorrect: false },
      { id: "111e", text: "IP addresses", isCorrect: false }
    ]
  },
  {
    id: 112,
    text: "Which statement describes a feature of the IP protocol?",
    isMultiSelect: false,
    options: [
      { id: "112a", text: "It is a connection-oriented protocol.", isCorrect: false },
      { id: "112b", text: "It is responsible for reliable delivery of packets.", isCorrect: false },
      { id: "112c", text: "It operates independently of the underlying network media.", isCorrect: true },
      { id: "112d", text: "It guarantees the order of packet delivery.", isCorrect: false }
    ]
  },
  {
    id: 113,
    text: "How many host addresses are available on a network with a /23 mask?",
    isMultiSelect: false,
    options: [
      { id: "113a", text: "254", isCorrect: false },
      { id: "113b", text: "510", isCorrect: true },
      { id: "113c", text: "512", isCorrect: false },
      { id: "113d", text: "1022", isCorrect: false }
    ]
  },
  {
    id: 114,
    text: "Which ICMP message is used by traceroute?",
    isMultiSelect: false,
    options: [
      { id: "114a", text: "Echo Request", isCorrect: false },
      { id: "114b", text: "Echo Reply", isCorrect: false },
      { id: "114c", text: "Time Exceeded", isCorrect: true },
      { id: "114d", text: "Destination Unreachable", isCorrect: false }
    ]
  },
  {
    id: 115,
    text: "Which control flag ends a TCP session?",
    isMultiSelect: false,
    options: [
      { id: "115a", text: "SYN", isCorrect: false },
      { id: "115b", text: "ACK", isCorrect: false },
      { id: "115c", text: "RST", isCorrect: false },
      { id: "115d", text: "FIN", isCorrect: true }
    ]
  },
  {
    id: 116,
    text: "What are two characteristics of the application layer of the TCP/IP model? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "116a", text: "It is responsible for logical addressing.", isCorrect: false },
      { id: "116b", text: "It is closest to the end user.", isCorrect: true },
      { id: "116c", text: "It provides network services to applications.", isCorrect: true },
      { id: "116d", text: "It segments data for transmission.", isCorrect: false }
    ]
  },
  {
    id: 117,
    text: "What is the purpose of network security authentication?",
    isMultiSelect: false,
    options: [
      { id: "117a", text: "To determine what resources a user can access", isCorrect: false },
      { id: "117b", text: "To verify the identity of a user or process", isCorrect: true },
      { id: "117c", text: "To protect data from being altered", isCorrect: false },
      { id: "117d", text: "To hide the content of messages", isCorrect: false }
    ]
  },
  {
    id: 118,
    text: "Which IPv6 address type begins with FE80?",
    isMultiSelect: false,
    options: [
      { id: "118a", text: "Global Unicast", isCorrect: false },
      { id: "118b", text: "Unique Local", isCorrect: false },
      { id: "118c", text: "Link-Local", isCorrect: true },
      { id: "118d", text: "Multicast", isCorrect: false }
    ]
  },
  {
    id: 119,
    text: "What is redundancy?",
    isMultiSelect: false,
    options: [
      { id: "119a", text: "The process of sending duplicate data", isCorrect: false },
      { id: "119b", text: "The design of installing duplicate network components to provide alternate paths", isCorrect: true },
      { id: "119c", text: "A type of network attack", isCorrect: false },
      { id: "119d", text: "A method for compressing data", isCorrect: false }
    ]
  },
  {
    id: 120,
    text: "Which type of IPv6 unicast address is not routable between networks?",
    isMultiSelect: false,
    options: [
      { id: "120a", text: "Global Unicast Address (GUA)", isCorrect: false },
      { id: "120b", text: "Unique Local Address (ULA)", isCorrect: false },
      { id: "120c", text: "Link-Local Address (LLA)", isCorrect: true },
      { id: "120d", text: "Anycast Address", isCorrect: false }
    ]
  },
  {
    id: 121,
    text: "Why is NAT not needed in IPv6?",
    isMultiSelect: false,
    options: [
      { id: "121a", text: "Because IPv6 has built-in encryption", isCorrect: false },
      { id: "121b", text: "Because the huge address space eliminates the need to conserve addresses", isCorrect: true },
      { id: "121c", text: "Because IPv6 addresses are shorter", isCorrect: false },
      { id: "121d", text: "Because IPv6 does not support private addresses", isCorrect: false }
    ]
  },
  {
    id: 122,
    text: "Which protocols support hosted web, file transfer, and email services? (Choose three.)",
    isMultiSelect: true,
    options: [
      { id: "122a", text: "HTTP", isCorrect: true },
      { id: "122b", text: "FTP", isCorrect: true },
      { id: "122c", text: "SMTP", isCorrect: true },
      { id: "122d", text: "ICMP", isCorrect: false },
      { id: "122e", text: "ARP", isCorrect: false }
    ]
  },
  {
    id: 123,
    text: "What factor is important when designing a small network?",
    isMultiSelect: false,
    options: [
      { id: "123a", text: "Implementing complex redundancy", isCorrect: false },
      { id: "123b", text: "Using enterprise-grade equipment", isCorrect: false },
      { id: "123c", text: "Cost and simplicity", isCorrect: true },
      { id: "123d", text: "Connecting to multiple ISPs", isCorrect: false }
    ]
  },
  {
    id: 124,
    text: "Which device forwards frames based on MAC addresses?",
    isMultiSelect: false,
    options: [
      { id: "124a", text: "Router", isCorrect: false },
      { id: "124b", text: "Switch", isCorrect: true },
      { id: "124c", text: "Hub", isCorrect: false },
      { id: "124d", text: "Modem", isCorrect: false }
    ]
  },
  {
    id: 125,
    text: "What is the most important reason for moving to IPv6?",
    isMultiSelect: false,
    options: [
      { id: "125a", text: "Simpler header format", isCorrect: false },
      { id: "125b", text: "Larger address space / Depletion of IPv4 addresses", isCorrect: true },
      { id: "125c", text: "Built-in security", isCorrect: false },
      { id: "125d", text: "Faster routing", isCorrect: false }
    ]
  },
  {
    id: 126,
    text: "Which Windows tool shows active network connections?",
    isMultiSelect: false,
    options: [
      { id: "126a", text: "Device Manager", isCorrect: false },
      { id: "126b", text: "Disk Management", isCorrect: false },
      { id: "126c", text: "Resource Monitor", isCorrect: false },
      { id: "126d", text: "netstat command", isCorrect: true }
    ]
  },
  {
    id: 127,
    text: "Which protocol resolves IPv4 addresses to MAC addresses?",
    isMultiSelect: false,
    options: [
      { id: "127a", text: "DNS", isCorrect: false },
      { id: "127b", text: "DHCP", isCorrect: false },
      { id: "127c", text: "ARP", isCorrect: true },
      { id: "127d", text: "RARP", isCorrect: false }
    ]
  },
  {
    id: 128,
    text: "Which routing metric is used to choose the best path by protocol RIP?",
    isMultiSelect: false,
    options: [
      { id: "128a", text: "Hop count", isCorrect: true },
      { id: "128b", text: "MAC address", isCorrect: false },
      { id: "128c", text: "Port number", isCorrect: false },
      { id: "128d", text: "Bandwidth", isCorrect: false }
    ]
  },
  {
    id: 129,
    text: "What is the broadcast address for a network 192.168.1.0/24?",
    isMultiSelect: false,
    options: [
      { id: "129a", text: "192.168.1.255", isCorrect: true },
      { id: "129b", text: "192.168.1.0", isCorrect: false },
      { id: "129c", text: "192.168.1.1", isCorrect: false },
      { id: "129d", text: "192.168.1.254", isCorrect: false }
    ]
  },
  {
    id: 130,
    text: "What is the purpose of pinging the default gateway?",
    isMultiSelect: false,
    options: [
      { id: "130a", text: "To test connectivity to a device on the local network", isCorrect: true },
      { id: "130b", text: "To test connectivity to the Internet", isCorrect: false },
      { id: "130c", text: "To test DNS resolution", isCorrect: false },
      { id: "130d", text: "To release an IP address", isCorrect: false }
    ]
  },
  {
    id: 131,
    text: "Which command shows neighbor device information on Cisco equipment?",
    isMultiSelect: false,
    options: [
      { id: "131a", text: "show cdp neighbors", isCorrect: true },
      { id: "131b", text: "show ip neighbors", isCorrect: false },
      { id: "131c", text: "show arp", isCorrect: false },
      { id: "131d", text: "show interfaces", isCorrect: false }
    ]
  },
  {
    id: 132,
    text: "Which addressing method allows IPv6 devices to get DNS via DHCPv6?",
    isMultiSelect: false,
    options: [
      { id: "132a", text: "Stateless Address Autoconfiguration (SLAAC)", isCorrect: false },
      { id: "132b", text: "Stateful DHCPv6", isCorrect: true },
      { id: "132c", text: "EUI-64", isCorrect: false },
      { id: "132d", text: "Manual configuration", isCorrect: false }
    ]
  },
  {
    id: 133,
    text: "Which of the following is NOT a function of the Application layer in the TCP/IP model?",
    isMultiSelect: false,
    options: [
      { id: "133a", text: "Session management", isCorrect: false },
      { id: "133b", text: "Encryption and decryption", isCorrect: false },
      { id: "133c", text: "Determining the best path through the internetwork", isCorrect: true },
      { id: "133d", text: "Name resolution", isCorrect: false }
    ]
  },
  {
    id: 134,
    text: "How many host addresses are available on the 192.168.10.128/27 network?",
    isMultiSelect: false,
    options: [
      { id: "134a", text: "32", isCorrect: false },
      { id: "134b", text: "30", isCorrect: true },
      { id: "134c", text: "62", isCorrect: false },
      { id: "134d", text: "254", isCorrect: false }
    ]
  },
  {
    id: 135,
    text: "What is the first usable host address for 187.249.199.72/22?",
    isMultiSelect: false,
    options: [
      { id: "135a", text: "187.249.196.1", isCorrect: true },
      { id: "135b", text: "187.249.199.1", isCorrect: false },
      { id: "135c", text: "187.249.192.1", isCorrect: false },
      { id: "135d", text: "187.249.198.1", isCorrect: false }
    ]
  },
  {
    id: 136,
    text: "According to IANA, how many types of ports exist?",
    isMultiSelect: false,
    options: [
      { id: "136a", text: "2", isCorrect: false },
      { id: "136b", text: "3 (Well-known, Registered, Dynamic)", isCorrect: true },
      { id: "136c", text: "4", isCorrect: false },
      { id: "136d", text: "65535", isCorrect: false }
    ]
  },
  {
    id: 137,
    text: "What is the internet?",
    isMultiSelect: false,
    options: [
      { id: "137a", text: "A single large physical computer located in the USA", isCorrect: false },
      { id: "137b", text: "A global network of interconnected networks using TCP/IP protocol suite", isCorrect: true },
      { id: "137c", text: "A private network owned by a single corporation", isCorrect: false },
      { id: "137d", text: "A software application used for web browsing", isCorrect: false }
    ]
  },
  {
    id: 138,
    text: "Which three commands are used to set up secure access to a router through a connection to the console interface? (Choose three.)",
    isMultiSelect: true,
    options: [
      { id: "138a", text: "line console 0", isCorrect: true },
      { id: "138b", text: "password cisco", isCorrect: true },
      { id: "138c", text: "login", isCorrect: true },
      { id: "138d", text: "interface fastethernet 0/0", isCorrect: false },
      { id: "138e", text: "enable secret cisco", isCorrect: false }
    ]
  },
  {
    id: 139,
    text: "Which two tasks can be performed by a local DNS server? (Choose two.)",
    isMultiSelect: true,
    options: [
      { id: "139a", text: "mapping name-to-IP addresses for internal hosts", isCorrect: true },
      { id: "139b", text: "forwarding name resolution requests between servers", isCorrect: true },
      { id: "139c", text: "allowing data transfer between two network devices", isCorrect: false },
      { id: "139d", text: "retrieving email messages", isCorrect: false }
    ]
  },
  {
    id: 140,
    text: "What is an accurate description of redundancy?",
    isMultiSelect: false,
    options: [
      { id: "140a", text: "configuring a router with a complete MAC address database", isCorrect: false },
      { id: "140b", text: "designing a network to use multiple paths between switches to ensure no single point of failure", isCorrect: true },
      { id: "140c", text: "configuring a switch with proper security to filter all traffic", isCorrect: false },
      { id: "140d", text: "using virtual devices for all traffic routing", isCorrect: false }
    ]
  }
];

export const getFullPool = (): Question[] => {
  return [...RAW_QUESTIONS];
};