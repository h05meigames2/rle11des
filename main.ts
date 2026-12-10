import z from'fs';let[y]=z.readdirSync('/input')
z.writeFileSync('/output/'+y.replace(/..$/,'out'),(z.readFileSync('/input/'+y)+'').replace(/.+\n/,'').replace(/(.)\1*/g,z=>z.length+z[0]))
