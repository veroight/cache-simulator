abstract class Policy {}

interface WritePolicy extends Policy {}

interface SubsPolicy extends Policy {}

class WriteBack implements WritePolicy {}

class WriteThrough implements WritePolicy {}

class WriteAllocate implements WritePolicy {}

class WriteNoAllocate implements WritePolicy {}

export { WriteBack, WriteThrough, WriteAllocate, WriteNoAllocate }

export type { WritePolicy, SubsPolicy }
