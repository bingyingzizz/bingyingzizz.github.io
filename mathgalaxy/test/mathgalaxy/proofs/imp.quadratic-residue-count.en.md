# imp.quadratic-residue-count · implication · draft translation

prop.zmodn-field ⇒ prop.quadratic-residue-count

The two preimages of every nonzero square are negatives of each other

By `prop.zmodn-field`, the residue classes modulo $p$ form a field. If two nonzero elements $u,v$ satisfy $u^2=v^2$, then $(u-v)(u+v)=0$, so $u=v$ or $u=-v$. Conversely, either of these two cases gives the same square.

Since $p$ is an odd prime and $u$ is nonzero, $u\ne-u$; otherwise $2u=0$ would force $u=0$. Thus the preimage of each nonzero square consists exactly of two distinct nonzero elements $u,-u$. Partition the $p-1$ nonzero classes into these pairs to obtain $(p-1)/2$ quadratic residues. The remaining $(p-1)-(p-1)/2=(p-1)/2$ classes are quadratic nonresidues.

[Chinese original](./imp.quadratic-residue-count.md)
