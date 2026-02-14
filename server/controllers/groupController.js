const Group = require('../models/Group');
const Member = require('../models/Member');

// @desc    Create a new group
// @route   POST /api/groups
// @access  Public
const createGroup = async (req, res) => {
    try {
        const { name, members } = req.body; // members: ["Name1", "Name2"]

        const group = await Group.create({ name });

        if (members && members.length > 0) {
            const memberPromises = members.map(memberName => {
                return Member.create({
                    name: memberName,
                    groupId: group._id
                });
            });

            const createdMembers = await Promise.all(memberPromises);
            group.members = createdMembers.map(m => m._id);
            await group.save();
        }

        res.status(201).json(group);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all groups
// @route   GET /api/groups
// @access  Public
const getGroups = async (req, res) => {
    try {
        const groups = await Group.find().populate('members');
        res.json(groups);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single group
// @route   GET /api/groups/:id
// @access  Public
const getGroup = async (req, res) => {
    try {
        const group = await Group.findById(req.params.id).populate('members');
        if (group) {
            res.json(group);
        } else {
            res.status(404).json({ message: 'Group not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add member to group
// @route   POST /api/groups/:id/members
// @access  Public
const addMember = async (req, res) => {
    try {
        const { name, email } = req.body;
        const group = await Group.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        const member = await Member.create({
            name,
            email,
            groupId: group._id
        });

        group.members.push(member._id);
        await group.save();

        res.status(201).json(member);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    createGroup,
    getGroups,
    getGroup,
    addMember,
};
