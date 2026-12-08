import sys,glob
from PIL import Image
files=sorted(f for f in glob.glob(sys.argv[1]+'/*.png') if ('hero' in f)==(sys.argv[3]=='hero'))
per=int(sys.argv[4]) if len(sys.argv)>4 else 6
for k in range(0,len(files),per):
    ims=[Image.open(f) for f in files[k:k+per]];W=max(i.width for i in ims)
    cols=2;rows=(len(ims)+1)//2;hs=[max(i.height for i in ims[r*2:r*2+2]) for r in range(rows)]
    sheet=Image.new('RGB',(W*cols,sum(hs)),(0,0,0));y=0
    for r in range(rows):
        for c in range(2):
            j=r*2+c
            if j<len(ims):sheet.paste(ims[j],(c*W,y))
        y+=hs[r]
    sheet.save(f'{sys.argv[2]}-{k//per}.png');print(f'{sys.argv[2]}-{k//per}.png',[f.split("/")[-1] for f in files[k:k+per]])
