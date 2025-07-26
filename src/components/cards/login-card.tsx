'use client'

import Image from 'next/image'
import React from 'react'

type LoginTypes = {
  source: any;
  classname: string;
  alt: string;
  name: string;
};

export default function LoginCard({ source, alt, classname, name }: LoginTypes) {
  return (
    <div className="flex items-left justify-stretch content-start p-4 space-y-2 space-x-4  w-64 h-20 border border-gray-400 hover:bg-gray-100 rounded-lg">
      <div className="flex items-center space-x-4">
        <Image src={source} alt={alt} className={classname} />
      </div>
      <span className="text-lg font-medium text-gray-800">{name}</span>
    </div>
  );
}
