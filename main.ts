q=require('fs'),[j]=q.readdirSync('/input')
q.writeFileSync('/output/'+j.replace(/..$/,'out'),(q.readFileSync('/input/'+j)+'').replace(/.*\n/,'').replace(/(.)\1*/g,q=>q.length+q[0]))