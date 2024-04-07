abstract class Policy {}

abstract class WritePolicy extends Policy {}

abstract class SubsPolicy extends Policy {}

class WriteBack extends WritePolicy {}

class WriteThrough extends WritePolicy {}

class WriteAllocate extends WritePolicy {}

class WriteNoAllocate extends WritePolicy {}

export { Policy, WritePolicy, SubsPolicy, WriteBack, WriteThrough, WriteAllocate, WriteNoAllocate }
