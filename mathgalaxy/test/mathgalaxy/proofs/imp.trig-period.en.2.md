# imp.trig-period · implication · draft translation

By `prop.pi-exists` and `def.pi`, setting $a=\pi/2\in(0,2)$ gives $\cos a=0$. Starting with the third term of the sine series, each successive pair of terms has positive sum, so $\sin a\ge a-a^3/6>0$. By `thm.euler-formula` and the parity of sine and cosine, $1=\exp(ia)\exp(-ia)=\sin^2 a$, whence $\sin a=1$. Thus $\exp(ia)=i$. Squaring and using `prop.exp-properties` gives $\exp(i\pi)=-1$, and squaring again gives $\exp(2\pi i)=1$. Hence $\exp(\pm i(z+2\pi))=\exp(\pm iz)$. Adding and subtracting the two identities and applying `thm.euler-formula` yields both periodicity formulas.

[Chinese original](./imp.trig-period.md)
