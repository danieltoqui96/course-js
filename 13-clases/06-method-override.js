class Entidad {
  constructor(id) {
    this.id = id;
    this.create_at = new Date();
  }

  save() {
    console.log("save en Entidad");
  }
}

class User extends Entidad {
  constructor(name) {
    super(1);
    this.name = name;
  }

  save() {
    super.save();
    console.log("save en Usurario");
  }
}

const u = new User("chanchito feliz");
